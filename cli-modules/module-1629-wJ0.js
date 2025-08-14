var wJ0 = E((Rs2) => {
    Object.defineProperty(Rs2, "__esModule", {
        value: !0
    });
    Rs2.makeClientConstructor = Ms2;
    Rs2.loadPackageDefinition = XK6;
    var s31 = zJ0(),
        YK6 = {
            unary: s31.Client.prototype.makeUnaryRequest,
            server_stream: s31.Client.prototype.makeServerStreamRequest,
            client_stream: s31.Client.prototype.makeClientStreamRequest,
            bidi: s31.Client.prototype.makeBidiStreamRequest
        };

    function UJ0(A) {
        return ["__proto__", "prototype", "constructor"].includes(A)
    }

    function Ms2(A, B, Q) {
        if (!Q) Q = {};
        class Z extends s31.Client {}
        return Object.keys(A).forEach((D) => {
            if (UJ0(D)) return;
            let G = A[D],
                F;
            if (typeof D === "string" && D.charAt(0) === "$") throw new Error("Method names cannot start with $");
            if (G.requestStream)
                if (G.responseStream) F = "bidi";
                else F = "client_stream";
            else if (G.responseStream) F = "server_stream";
            else F = "unary";
            let {
                requestSerialize: I,
                responseDeserialize: Y
            } = G, W = WK6(YK6[F], G.path, I, Y);
            if (Z.prototype[D] = W, Object.assign(Z.prototype[D], G), G.originalName && !UJ0(G.originalName)) Z.prototype[G.originalName] = Z.prototype[D]
        }), Z.service = A, Z.serviceName = B, Z
    }

    function WK6(A, B, Q, Z) {
        return function(...D) {
            return A.call(this, B, Q, Z, ...D)
        }
    }

    function JK6(A) {
        return "format" in A
    }

    function XK6(A) {
        let B = {};
        for (let Q in A)
            if (Object.prototype.hasOwnProperty.call(A, Q)) {
                let Z = A[Q],
                    D = Q.split(".");
                if (D.some((I) => UJ0(I))) continue;
                let G = D[D.length - 1],
                    F = B;
                for (let I of D.slice(0, -1)) {
                    if (!F[I]) F[I] = {};
                    F = F[I]
                }
                if (JK6(Z)) F[G] = Z;
                else F[G] = Ms2(Z, G, {})
            } return B
    }
});