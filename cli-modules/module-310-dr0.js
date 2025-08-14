var dr0 = E((Op) => {
    var bk9 = Op && Op.__awaiter || function(A, B, Q, Z) {
        function D(G) {
            return G instanceof Q ? G : new Q(function(F) {
                F(G)
            })
        }
        return new(Q || (Q = Promise))(function(G, F) {
            function I(J) {
                try {
                    W(Z.next(J))
                } catch (X) {
                    F(X)
                }
            }

            function Y(J) {
                try {
                    W(Z.throw(J))
                } catch (X) {
                    F(X)
                }
            }

            function W(J) {
                J.done ? G(J.value) : D(J.value).then(I, Y)
            }
            W((Z = Z.apply(A, B || [])).next())
        })
    };
    Object.defineProperty(Op, "__esModule", {
        value: !0
    });
    Op._fetchTxtRecords = void 0;
    var fk9 = new Uint8Array([0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 13, 102, 101, 97, 116, 117, 114, 101, 97, 115, 115, 101, 116, 115, 3, 111, 114, 103, 0, 0, 16, 0, 1]),
        hk9 = "https://cloudflare-dns.com/dns-query",
        gk9 = ["i", "e", "d"],
        uk9 = 200;

    function mk9(A) {
        return bk9(this, void 0, void 0, function*() {
            let B = yield A(hk9, {
                method: "POST",
                headers: {
                    "Content-Type": "application/dns-message",
                    Accept: "application/dns-message"
                },
                body: fk9
            });
            if (!B.ok) {
                let D = new Error("Failed to fetch TXT records from DNS");
                throw D.name = "DnsTxtFetchError", D
            }
            let Q = yield B.arrayBuffer(), Z = new Uint8Array(Q);
            return dk9(Z)
        })
    }
    Op._fetchTxtRecords = mk9;

    function dk9(A) {
        let B = A.findIndex((Z, D) => D < uk9 && String.fromCharCode(Z) === "=" && gk9.includes(String.fromCharCode(A[D - 1])));
        if (B === -1) {
            let Z = new Error("Failed to parse TXT records from DNS");
            throw Z.name = "DnsTxtParseError", Z
        }
        let Q = "";
        for (let Z = B - 1; Z < A.length; Z++) Q += String.fromCharCode(A[Z]);
        return Q.split(",")
    }
});