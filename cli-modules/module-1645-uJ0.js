var uJ0 = E((Rr2) => {
    var LC6 = Rr2,
        MC6 = RP1();
    LC6[".google.protobuf.Any"] = {
        fromObject: function(A) {
            if (A && A["@type"]) {
                var B = A["@type"].substring(A["@type"].lastIndexOf("/") + 1),
                    Q = this.lookup(B);
                if (Q) {
                    var Z = A["@type"].charAt(0) === "." ? A["@type"].slice(1) : A["@type"];
                    if (Z.indexOf("/") === -1) Z = "/" + Z;
                    return this.create({
                        type_url: Z,
                        value: Q.encode(Q.fromObject(A)).finish()
                    })
                }
            }
            return this.fromObject(A)
        },
        toObject: function(A, B) {
            var Q = "type.googleapis.com/",
                Z = "",
                D = "";
            if (B && B.json && A.type_url && A.value) {
                D = A.type_url.substring(A.type_url.lastIndexOf("/") + 1), Z = A.type_url.substring(0, A.type_url.lastIndexOf("/") + 1);
                var G = this.lookup(D);
                if (G) A = G.decode(A.value)
            }
            if (!(A instanceof this.ctor) && A instanceof MC6) {
                var F = A.$type.toObject(A, B),
                    I = A.$type.fullName[0] === "." ? A.$type.fullName.slice(1) : A.$type.fullName;
                if (Z === "") Z = Q;
                return D = Z + I, F["@type"] = D, F
            }
            return this.toObject(A, B)
        }
    }
});