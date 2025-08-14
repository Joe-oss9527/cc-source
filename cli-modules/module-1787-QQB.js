var QQB = E((pM6) => {
    var AQB = VK0(),
        mM6 = e9B();
    pM6.build = lM6;

    function dM6(A) {
        function B(Q) {
            return Q < 10 ? "0" + Q : Q
        }
        return A.getUTCFullYear() + "-" + B(A.getUTCMonth() + 1) + "-" + B(A.getUTCDate()) + "T" + B(A.getUTCHours()) + ":" + B(A.getUTCMinutes()) + ":" + B(A.getUTCSeconds()) + "Z"
    }
    var cM6 = Object.prototype.toString;

    function BQB(A) {
        var B = cM6.call(A).match(/\[object (.*)\]/);
        return B ? B[1] : B
    }

    function lM6(A, B) {
        var Q = {
                version: "1.0",
                encoding: "UTF-8"
            },
            Z = {
                pubid: "-//Apple//DTD PLIST 1.0//EN",
                sysid: "http://www.apple.com/DTDs/PropertyList-1.0.dtd"
            },
            D = mM6.create("plist");
        if (D.dec(Q.version, Q.encoding, Q.standalone), D.dtd(Z.pubid, Z.sysid), D.att("version", "1.0"), wK0(A, D), !B) B = {};
        return B.pretty = B.pretty !== !1, D.end(B)
    }

    function wK0(A, B) {
        var Q, Z, D, G = BQB(A);
        if (G == "Undefined") return;
        else if (Array.isArray(A)) {
            B = B.ele("array");
            for (Z = 0; Z < A.length; Z++) wK0(A[Z], B)
        } else if (Buffer.isBuffer(A)) B.ele("data").raw(A.toString("base64"));
        else if (G == "Object") {
            B = B.ele("dict");
            for (D in A)
                if (A.hasOwnProperty(D)) B.ele("key").txt(D), wK0(A[D], B)
        } else if (G == "Number") Q = A % 1 === 0 ? "integer" : "real", B.ele(Q).txt(A.toString());
        else if (G == "BigInt") B.ele("integer").txt(A);
        else if (G == "Date") B.ele("date").txt(dM6(new Date(A)));
        else if (G == "Boolean") B.ele(A ? "true" : "false");
        else if (G == "String") B.ele("string").txt(A);
        else if (G == "ArrayBuffer") B.ele("data").raw(AQB.fromByteArray(A));
        else if (A && A.buffer && BQB(A.buffer) == "ArrayBuffer") B.ele("data").raw(AQB.fromByteArray(new Uint8Array(A.buffer), B));
        else if (G === "Null") B.ele("null").txt("")
    }
});