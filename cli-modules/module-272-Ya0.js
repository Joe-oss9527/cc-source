var Ya0 = E((Bi8, Ia0) => {
    var _p1 = Xi0(),
        nP9 = W1("util"),
        jp1 = W1("path"),
        aP9 = W1("http"),
        sP9 = W1("https"),
        rP9 = W1("url").parse,
        oP9 = W1("fs"),
        tP9 = W1("stream").Stream,
        yp1 = wi0(),
        eP9 = bi0(),
        AS9 = Da0(),
        kp1 = Fa0();
    Ia0.exports = B8;
    nP9.inherits(B8, _p1);

    function B8(A) {
        if (!(this instanceof B8)) return new B8(A);
        this._overheadLength = 0, this._valueLength = 0, this._valuesToMeasure = [], _p1.call(this), A = A || {};
        for (var B in A) this[B] = A[B]
    }
    B8.LINE_BREAK = `\r
`;
    B8.DEFAULT_CONTENT_TYPE = "application/octet-stream";
    B8.prototype.append = function(A, B, Q) {
        if (Q = Q || {}, typeof Q == "string") Q = {
            filename: Q
        };
        var Z = _p1.prototype.append.bind(this);
        if (typeof B == "number") B = "" + B;
        if (Array.isArray(B)) {
            this._error(new Error("Arrays are not supported."));
            return
        }
        var D = this._multiPartHeader(A, B, Q),
            G = this._multiPartFooter();
        Z(D), Z(B), Z(G), this._trackLength(D, B, Q)
    };
    B8.prototype._trackLength = function(A, B, Q) {
        var Z = 0;
        if (Q.knownLength != null) Z += +Q.knownLength;
        else if (Buffer.isBuffer(B)) Z = B.length;
        else if (typeof B === "string") Z = Buffer.byteLength(B);
        if (this._valueLength += Z, this._overheadLength += Buffer.byteLength(A) + B8.LINE_BREAK.length, !B || !B.path && !(B.readable && Object.prototype.hasOwnProperty.call(B, "httpVersion")) && !(B instanceof tP9)) return;
        if (!Q.knownLength) this._valuesToMeasure.push(B)
    };
    B8.prototype._lengthRetriever = function(A, B) {
        if (Object.prototype.hasOwnProperty.call(A, "fd"))
            if (A.end != null && A.end != 1 / 0 && A.start != null) B(null, A.end + 1 - (A.start ? A.start : 0));
            else oP9.stat(A.path, function(Q, Z) {
                var D;
                if (Q) {
                    B(Q);
                    return
                }
                D = Z.size - (A.start ? A.start : 0), B(null, D)
            });
        else if (Object.prototype.hasOwnProperty.call(A, "httpVersion")) B(null, +A.headers["content-length"]);
        else if (Object.prototype.hasOwnProperty.call(A, "httpModule")) A.on("response", function(Q) {
            A.pause(), B(null, +Q.headers["content-length"])
        }), A.resume();
        else B("Unknown stream")
    };
    B8.prototype._multiPartHeader = function(A, B, Q) {
        if (typeof Q.header == "string") return Q.header;
        var Z = this._getContentDisposition(B, Q),
            D = this._getContentType(B, Q),
            G = "",
            F = {
                "Content-Disposition": ["form-data", 'name="' + A + '"'].concat(Z || []),
                "Content-Type": [].concat(D || [])
            };
        if (typeof Q.header == "object") kp1(F, Q.header);
        var I;
        for (var Y in F)
            if (Object.prototype.hasOwnProperty.call(F, Y)) {
                if (I = F[Y], I == null) continue;
                if (!Array.isArray(I)) I = [I];
                if (I.length) G += Y + ": " + I.join("; ") + B8.LINE_BREAK
            } return "--" + this.getBoundary() + B8.LINE_BREAK + G + B8.LINE_BREAK
    };
    B8.prototype._getContentDisposition = function(A, B) {
        var Q, Z;
        if (typeof B.filepath === "string") Q = jp1.normalize(B.filepath).replace(/\\/g, "/");
        else if (B.filename || A.name || A.path) Q = jp1.basename(B.filename || A.name || A.path);
        else if (A.readable && Object.prototype.hasOwnProperty.call(A, "httpVersion")) Q = jp1.basename(A.client._httpMessage.path || "");
        if (Q) Z = 'filename="' + Q + '"';
        return Z
    };
    B8.prototype._getContentType = function(A, B) {
        var Q = B.contentType;
        if (!Q && A.name) Q = yp1.lookup(A.name);
        if (!Q && A.path) Q = yp1.lookup(A.path);
        if (!Q && A.readable && Object.prototype.hasOwnProperty.call(A, "httpVersion")) Q = A.headers["content-type"];
        if (!Q && (B.filepath || B.filename)) Q = yp1.lookup(B.filepath || B.filename);
        if (!Q && typeof A == "object") Q = B8.DEFAULT_CONTENT_TYPE;
        return Q
    };
    B8.prototype._multiPartFooter = function() {
        return function(A) {
            var B = B8.LINE_BREAK,
                Q = this._streams.length === 0;
            if (Q) B += this._lastBoundary();
            A(B)
        }.bind(this)
    };
    B8.prototype._lastBoundary = function() {
        return "--" + this.getBoundary() + "--" + B8.LINE_BREAK
    };
    B8.prototype.getHeaders = function(A) {
        var B, Q = {
            "content-type": "multipart/form-data; boundary=" + this.getBoundary()
        };
        for (B in A)
            if (Object.prototype.hasOwnProperty.call(A, B)) Q[B.toLowerCase()] = A[B];
        return Q
    };
    B8.prototype.setBoundary = function(A) {
        this._boundary = A
    };
    B8.prototype.getBoundary = function() {
        if (!this._boundary) this._generateBoundary();
        return this._boundary
    };
    B8.prototype.getBuffer = function() {
        var A = new Buffer.alloc(0),
            B = this.getBoundary();
        for (var Q = 0, Z = this._streams.length; Q < Z; Q++)
            if (typeof this._streams[Q] !== "function") {
                if (Buffer.isBuffer(this._streams[Q])) A = Buffer.concat([A, this._streams[Q]]);
                else A = Buffer.concat([A, Buffer.from(this._streams[Q])]);
                if (typeof this._streams[Q] !== "string" || this._streams[Q].substring(2, B.length + 2) !== B) A = Buffer.concat([A, Buffer.from(B8.LINE_BREAK)])
            } return Buffer.concat([A, Buffer.from(this._lastBoundary())])
    };
    B8.prototype._generateBoundary = function() {
        var A = "--------------------------";
        for (var B = 0; B < 24; B++) A += Math.floor(Math.random() * 10).toString(16);
        this._boundary = A
    };
    B8.prototype.getLengthSync = function() {
        var A = this._overheadLength + this._valueLength;
        if (this._streams.length) A += this._lastBoundary().length;
        if (!this.hasKnownLength()) this._error(new Error("Cannot calculate proper length in synchronous way."));
        return A
    };
    B8.prototype.hasKnownLength = function() {
        var A = !0;
        if (this._valuesToMeasure.length) A = !1;
        return A
    };
    B8.prototype.getLength = function(A) {
        var B = this._overheadLength + this._valueLength;
        if (this._streams.length) B += this._lastBoundary().length;
        if (!this._valuesToMeasure.length) {
            process.nextTick(A.bind(this, null, B));
            return
        }
        eP9.parallel(this._valuesToMeasure, this._lengthRetriever, function(Q, Z) {
            if (Q) {
                A(Q);
                return
            }
            Z.forEach(function(D) {
                B += D
            }), A(null, B)
        })
    };
    B8.prototype.submit = function(A, B) {
        var Q, Z, D = {
            method: "post"
        };
        if (typeof A == "string") A = rP9(A), Z = kp1({
            port: A.port,
            path: A.pathname,
            host: A.hostname,
            protocol: A.protocol
        }, D);
        else if (Z = kp1(A, D), !Z.port) Z.port = Z.protocol == "https:" ? 443 : 80;
        if (Z.headers = this.getHeaders(A.headers), Z.protocol == "https:") Q = sP9.request(Z);
        else Q = aP9.request(Z);
        return this.getLength(function(G, F) {
            if (G && G !== "Unknown stream") {
                this._error(G);
                return
            }
            if (F) Q.setHeader("Content-Length", F);
            if (this.pipe(Q), B) {
                var I, Y = function(W, J) {
                    return Q.removeListener("error", Y), Q.removeListener("response", I), B.call(this, W, J)
                };
                I = Y.bind(this, null), Q.on("error", Y), Q.on("response", I)
            }
        }.bind(this)), Q
    };
    B8.prototype._error = function(A) {
        if (!this.error) this.error = A, this.pause(), this.emit("error", A)
    };
    B8.prototype.toString = function() {
        return "[object FormData]"
    };
    AS9(B8, "FormData")
});