var sMA = E((uMA) => {
    Object.defineProperty(uMA, "__esModule", {
        value: !0
    });
    uMA.SPECIAL_HEADERS = uMA.HEADER_STATE = uMA.MINOR = uMA.MAJOR = uMA.CONNECTION_TOKEN_CHARS = uMA.HEADER_CHARS = uMA.TOKEN = uMA.STRICT_TOKEN = uMA.HEX = uMA.URL_CHAR = uMA.STRICT_URL_CHAR = uMA.USERINFO_CHARS = uMA.MARK = uMA.ALPHANUM = uMA.NUM = uMA.HEX_MAP = uMA.NUM_MAP = uMA.ALPHA = uMA.FINISH = uMA.H_METHOD_MAP = uMA.METHOD_MAP = uMA.METHODS_RTSP = uMA.METHODS_ICE = uMA.METHODS_HTTP = uMA.METHODS = uMA.LENIENT_FLAGS = uMA.FLAGS = uMA.TYPE = uMA.ERROR = void 0;
    var TMQ = kMA(),
        PMQ;
    (function(A) {
        A[A.OK = 0] = "OK", A[A.INTERNAL = 1] = "INTERNAL", A[A.STRICT = 2] = "STRICT", A[A.LF_EXPECTED = 3] = "LF_EXPECTED", A[A.UNEXPECTED_CONTENT_LENGTH = 4] = "UNEXPECTED_CONTENT_LENGTH", A[A.CLOSED_CONNECTION = 5] = "CLOSED_CONNECTION", A[A.INVALID_METHOD = 6] = "INVALID_METHOD", A[A.INVALID_URL = 7] = "INVALID_URL", A[A.INVALID_CONSTANT = 8] = "INVALID_CONSTANT", A[A.INVALID_VERSION = 9] = "INVALID_VERSION", A[A.INVALID_HEADER_TOKEN = 10] = "INVALID_HEADER_TOKEN", A[A.INVALID_CONTENT_LENGTH = 11] = "INVALID_CONTENT_LENGTH", A[A.INVALID_CHUNK_SIZE = 12] = "INVALID_CHUNK_SIZE", A[A.INVALID_STATUS = 13] = "INVALID_STATUS", A[A.INVALID_EOF_STATE = 14] = "INVALID_EOF_STATE", A[A.INVALID_TRANSFER_ENCODING = 15] = "INVALID_TRANSFER_ENCODING", A[A.CB_MESSAGE_BEGIN = 16] = "CB_MESSAGE_BEGIN", A[A.CB_HEADERS_COMPLETE = 17] = "CB_HEADERS_COMPLETE", A[A.CB_MESSAGE_COMPLETE = 18] = "CB_MESSAGE_COMPLETE", A[A.CB_CHUNK_HEADER = 19] = "CB_CHUNK_HEADER", A[A.CB_CHUNK_COMPLETE = 20] = "CB_CHUNK_COMPLETE", A[A.PAUSED = 21] = "PAUSED", A[A.PAUSED_UPGRADE = 22] = "PAUSED_UPGRADE", A[A.PAUSED_H2_UPGRADE = 23] = "PAUSED_H2_UPGRADE", A[A.USER = 24] = "USER"
    })(PMQ = uMA.ERROR || (uMA.ERROR = {}));
    var SMQ;
    (function(A) {
        A[A.BOTH = 0] = "BOTH", A[A.REQUEST = 1] = "REQUEST", A[A.RESPONSE = 2] = "RESPONSE"
    })(SMQ = uMA.TYPE || (uMA.TYPE = {}));
    var jMQ;
    (function(A) {
        A[A.CONNECTION_KEEP_ALIVE = 1] = "CONNECTION_KEEP_ALIVE", A[A.CONNECTION_CLOSE = 2] = "CONNECTION_CLOSE", A[A.CONNECTION_UPGRADE = 4] = "CONNECTION_UPGRADE", A[A.CHUNKED = 8] = "CHUNKED", A[A.UPGRADE = 16] = "UPGRADE", A[A.CONTENT_LENGTH = 32] = "CONTENT_LENGTH", A[A.SKIPBODY = 64] = "SKIPBODY", A[A.TRAILING = 128] = "TRAILING", A[A.TRANSFER_ENCODING = 512] = "TRANSFER_ENCODING"
    })(jMQ = uMA.FLAGS || (uMA.FLAGS = {}));
    var yMQ;
    (function(A) {
        A[A.HEADERS = 1] = "HEADERS", A[A.CHUNKED_LENGTH = 2] = "CHUNKED_LENGTH", A[A.KEEP_ALIVE = 4] = "KEEP_ALIVE"
    })(yMQ = uMA.LENIENT_FLAGS || (uMA.LENIENT_FLAGS = {}));
    var a9;
    (function(A) {
        A[A.DELETE = 0] = "DELETE", A[A.GET = 1] = "GET", A[A.HEAD = 2] = "HEAD", A[A.POST = 3] = "POST", A[A.PUT = 4] = "PUT", A[A.CONNECT = 5] = "CONNECT", A[A.OPTIONS = 6] = "OPTIONS", A[A.TRACE = 7] = "TRACE", A[A.COPY = 8] = "COPY", A[A.LOCK = 9] = "LOCK", A[A.MKCOL = 10] = "MKCOL", A[A.MOVE = 11] = "MOVE", A[A.PROPFIND = 12] = "PROPFIND", A[A.PROPPATCH = 13] = "PROPPATCH", A[A.SEARCH = 14] = "SEARCH", A[A.UNLOCK = 15] = "UNLOCK", A[A.BIND = 16] = "BIND", A[A.REBIND = 17] = "REBIND", A[A.UNBIND = 18] = "UNBIND", A[A.ACL = 19] = "ACL", A[A.REPORT = 20] = "REPORT", A[A.MKACTIVITY = 21] = "MKACTIVITY", A[A.CHECKOUT = 22] = "CHECKOUT", A[A.MERGE = 23] = "MERGE", A[A["M-SEARCH"] = 24] = "M-SEARCH", A[A.NOTIFY = 25] = "NOTIFY", A[A.SUBSCRIBE = 26] = "SUBSCRIBE", A[A.UNSUBSCRIBE = 27] = "UNSUBSCRIBE", A[A.PATCH = 28] = "PATCH", A[A.PURGE = 29] = "PURGE", A[A.MKCALENDAR = 30] = "MKCALENDAR", A[A.LINK = 31] = "LINK", A[A.UNLINK = 32] = "UNLINK", A[A.SOURCE = 33] = "SOURCE", A[A.PRI = 34] = "PRI", A[A.DESCRIBE = 35] = "DESCRIBE", A[A.ANNOUNCE = 36] = "ANNOUNCE", A[A.SETUP = 37] = "SETUP", A[A.PLAY = 38] = "PLAY", A[A.PAUSE = 39] = "PAUSE", A[A.TEARDOWN = 40] = "TEARDOWN", A[A.GET_PARAMETER = 41] = "GET_PARAMETER", A[A.SET_PARAMETER = 42] = "SET_PARAMETER", A[A.REDIRECT = 43] = "REDIRECT", A[A.RECORD = 44] = "RECORD", A[A.FLUSH = 45] = "FLUSH"
    })(a9 = uMA.METHODS || (uMA.METHODS = {}));
    uMA.METHODS_HTTP = [a9.DELETE, a9.GET, a9.HEAD, a9.POST, a9.PUT, a9.CONNECT, a9.OPTIONS, a9.TRACE, a9.COPY, a9.LOCK, a9.MKCOL, a9.MOVE, a9.PROPFIND, a9.PROPPATCH, a9.SEARCH, a9.UNLOCK, a9.BIND, a9.REBIND, a9.UNBIND, a9.ACL, a9.REPORT, a9.MKACTIVITY, a9.CHECKOUT, a9.MERGE, a9["M-SEARCH"], a9.NOTIFY, a9.SUBSCRIBE, a9.UNSUBSCRIBE, a9.PATCH, a9.PURGE, a9.MKCALENDAR, a9.LINK, a9.UNLINK, a9.PRI, a9.SOURCE];
    uMA.METHODS_ICE = [a9.SOURCE];
    uMA.METHODS_RTSP = [a9.OPTIONS, a9.DESCRIBE, a9.ANNOUNCE, a9.SETUP, a9.PLAY, a9.PAUSE, a9.TEARDOWN, a9.GET_PARAMETER, a9.SET_PARAMETER, a9.REDIRECT, a9.RECORD, a9.FLUSH, a9.GET, a9.POST];
    uMA.METHOD_MAP = TMQ.enumToMap(a9);
    uMA.H_METHOD_MAP = {};
    Object.keys(uMA.METHOD_MAP).forEach((A) => {
        if (/^H/.test(A)) uMA.H_METHOD_MAP[A] = uMA.METHOD_MAP[A]
    });
    var kMQ;
    (function(A) {
        A[A.SAFE = 0] = "SAFE", A[A.SAFE_WITH_CB = 1] = "SAFE_WITH_CB", A[A.UNSAFE = 2] = "UNSAFE"
    })(kMQ = uMA.FINISH || (uMA.FINISH = {}));
    uMA.ALPHA = [];
    for (let A = 65; A <= 90; A++) uMA.ALPHA.push(String.fromCharCode(A)), uMA.ALPHA.push(String.fromCharCode(A + 32));
    uMA.NUM_MAP = {
        0: 0,
        1: 1,
        2: 2,
        3: 3,
        4: 4,
        5: 5,
        6: 6,
        7: 7,
        8: 8,
        9: 9
    };
    uMA.HEX_MAP = {
        0: 0,
        1: 1,
        2: 2,
        3: 3,
        4: 4,
        5: 5,
        6: 6,
        7: 7,
        8: 8,
        9: 9,
        A: 10,
        B: 11,
        C: 12,
        D: 13,
        E: 14,
        F: 15,
        a: 10,
        b: 11,
        c: 12,
        d: 13,
        e: 14,
        f: 15
    };
    uMA.NUM = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
    uMA.ALPHANUM = uMA.ALPHA.concat(uMA.NUM);
    uMA.MARK = ["-", "_", ".", "!", "~", "*", "'", "(", ")"];
    uMA.USERINFO_CHARS = uMA.ALPHANUM.concat(uMA.MARK).concat(["%", ";", ":", "&", "=", "+", "$", ","]);
    uMA.STRICT_URL_CHAR = ["!", '"', "$", "%", "&", "'", "(", ")", "*", "+", ",", "-", ".", "/", ":", ";", "<", "=", ">", "@", "[", "\\", "]", "^", "_", "`", "{", "|", "}", "~"].concat(uMA.ALPHANUM);
    uMA.URL_CHAR = uMA.STRICT_URL_CHAR.concat(["\t", "\f"]);
    for (let A = 128; A <= 255; A++) uMA.URL_CHAR.push(A);
    uMA.HEX = uMA.NUM.concat(["a", "b", "c", "d", "e", "f", "A", "B", "C", "D", "E", "F"]);
    uMA.STRICT_TOKEN = ["!", "#", "$", "%", "&", "'", "*", "+", "-", ".", "^", "_", "`", "|", "~"].concat(uMA.ALPHANUM);
    uMA.TOKEN = uMA.STRICT_TOKEN.concat([" "]);
    uMA.HEADER_CHARS = ["\t"];
    for (let A = 32; A <= 255; A++)
        if (A !== 127) uMA.HEADER_CHARS.push(A);
    uMA.CONNECTION_TOKEN_CHARS = uMA.HEADER_CHARS.filter((A) => A !== 44);
    uMA.MAJOR = uMA.NUM_MAP;
    uMA.MINOR = uMA.MAJOR;
    var zn;
    (function(A) {
        A[A.GENERAL = 0] = "GENERAL", A[A.CONNECTION = 1] = "CONNECTION", A[A.CONTENT_LENGTH = 2] = "CONTENT_LENGTH", A[A.TRANSFER_ENCODING = 3] = "TRANSFER_ENCODING", A[A.UPGRADE = 4] = "UPGRADE", A[A.CONNECTION_KEEP_ALIVE = 5] = "CONNECTION_KEEP_ALIVE", A[A.CONNECTION_CLOSE = 6] = "CONNECTION_CLOSE", A[A.CONNECTION_UPGRADE = 7] = "CONNECTION_UPGRADE", A[A.TRANSFER_ENCODING_CHUNKED = 8] = "TRANSFER_ENCODING_CHUNKED"
    })(zn = uMA.HEADER_STATE || (uMA.HEADER_STATE = {}));
    uMA.SPECIAL_HEADERS = {
        connection: zn.CONNECTION,
        "content-length": zn.CONTENT_LENGTH,
        "proxy-connection": zn.CONNECTION,
        "transfer-encoding": zn.TRANSFER_ENCODING,
        upgrade: zn.UPGRADE
    }
});