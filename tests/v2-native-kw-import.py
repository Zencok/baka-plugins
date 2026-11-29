"""Native full Kuwo V2 import regression. Run with path to current baka_ffi.dll."""
import ctypes
import http.server
import json
import pathlib
import sys
import threading
from urllib.parse import urlparse, parse_qs

requests = []
failures = []

class Fixture(http.server.BaseHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'
    def handle(self):
        try:
            super().handle()
        except ConnectionResetError:
            pass  # Native engine teardown closes the persistent local connection.

    def log_message(self, *_args):
        pass

    def do_GET(self):
        try:
            query = parse_qs(urlparse(self.path).query)
            requests.append(query)
            if urlparse(self.path).path == '/music.pay':
                body = {'songs': []}
            else:
                assert query['sig'] == ['fixture+sig']
                assert 'pn' not in query and 'rn' not in query
                body = {'errcode': 0, 'pagenum': 1, 'info': {
                    'id': '123', 'title': 'Native fixture', 'total': 768,
                    'musiclist': [{'id': str(i), 'name': 'Track', 'artist': 'Singer'}
                                  for i in range(1, 766)]}}
            data = json.dumps(body).encode()
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.send_header('Content-Length', str(len(data)))
            self.end_headers()
            self.wfile.write(data)
        except Exception as error:
            failures.append(str(error))
            self.send_error(500)

server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), Fixture)
threading.Thread(target=server.serve_forever, daemon=True).start()
library = ctypes.CDLL(str(pathlib.Path(sys.argv[1]).resolve()))
for name, arguments, result in [
    ('baka_engine_new', [ctypes.c_char_p], ctypes.c_void_p),
    ('baka_restore_plugins', [ctypes.c_void_p, ctypes.c_char_p], ctypes.c_void_p),
    ('baka_call', [ctypes.c_void_p, ctypes.c_char_p, ctypes.c_char_p, ctypes.c_char_p], ctypes.c_void_p),
    ('baka_last_error', [], ctypes.c_char_p),
    ('baka_string_free', [ctypes.c_void_p], None),
    ('baka_engine_free', [ctypes.c_void_p], None),
]:
    function = getattr(library, name)
    function.argtypes, function.restype = arguments, result

def take(pointer):
    if not pointer:
        raise RuntimeError(library.baka_last_error().decode())
    try:
        return json.loads(ctypes.string_at(pointer))
    finally:
        library.baka_string_free(pointer)

engine = library.baka_engine_new(b'{}')
try:
    source = (pathlib.Path(__file__).resolve().parents[1] / 'plugins/v2/kw.js').read_text(encoding='utf-8')
    source = source.replace('// {{REQUEST_HANDLER}}', 'const UPDATE_URL="";')
    source = source.replace('const response = await sdk.http.request(request);',
        'request.url = request.url.replace(/^https?:\\/\\/nplserver.kuwo.cn/, "http://127.0.0.1:PORT").replace("https://musicpay.kuwo.cn", "http://127.0.0.1:PORT"); const response = await sdk.http.request(request);'.replace('PORT', str(server.server_port)))
    take(library.baka_restore_plugins(engine, json.dumps({'plugins': [{
        'id': 'cc.baka.kw', 'enabled': True, 'variables': {}, 'source': source}], 'bindings': []}).encode()))
    link = 'http://nplserver.kuwo.cn/pl.svc?op=pl3_getlist&pid=123&sig=fixture%2bsig'
    result = take(library.baka_call(engine, b'cc.baka.kw', b'__importMusicSheet', json.dumps([link]).encode()))
    assert [track['id'] for track in result['musicList']] == [str(i) for i in range(1, 766)]
    assert result['worksNum'] == 768
    assert len([r for r in requests if r.get('op') == ['pl3_getlist']]) == 1
    assert len([r for r in requests if r.get('op') == ['query']]) == 8
    assert not failures, failures
    print('Native Kuwo import passed: 765 exact snapshot members, source worksNum768, one source fetch, original query retained')
finally:
    library.baka_engine_free(engine)
    server.shutdown()
