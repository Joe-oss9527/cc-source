var ow0 = E((UqB) => {
    Object.defineProperty(UqB, "__esModule", {
        value: !0
    });
    UqB.IdentityPoolClient = void 0;
    var I98 = Jv(),
        sw0 = Yv(),
        Y98 = KqB(),
        W98 = EqB();
    class rw0 extends I98.BaseExternalAccountClient {
        constructor(A, B) {
            super(A, B);
            let Q = sw0.originalOrCamelOptions(A),
                Z = Q.get("credential_source"),
                D = Q.get("subject_token_supplier");
            if (!Z && !D) throw new Error("A credential source or subject token supplier must be specified.");
            if (Z && D) throw new Error("Only one of credential source or subject token supplier can be specified.");
            if (D) this.subjectTokenSupplier = D, this.credentialSourceType = "programmatic";
            else {
                let G = sw0.originalOrCamelOptions(Z),
                    F = sw0.originalOrCamelOptions(G.get("format")),
                    I = F.get("type") || "text",
                    Y = F.get("subject_token_field_name");
                if (I !== "json" && I !== "text") throw new Error(`Invalid credential_source format "${I}"`);
                if (I === "json" && !Y) throw new Error("Missing subject_token_field_name for JSON credential_source format");
                let W = G.get("file"),
                    J = G.get("url"),
                    X = G.get("headers");
                if (W && J) throw new Error('No valid Identity Pool "credential_source" provided, must be either file or url.');
                else if (W && !J) this.credentialSourceType = "file", this.subjectTokenSupplier = new Y98.FileSubjectTokenSupplier({
                    filePath: W,
                    formatType: I,
                    subjectTokenFieldName: Y
                });
                else if (!W && J) this.credentialSourceType = "url", this.subjectTokenSupplier = new W98.UrlSubjectTokenSupplier({
                    url: J,
                    formatType: I,
                    subjectTokenFieldName: Y,
                    headers: X,
                    additionalGaxiosOptions: rw0.RETRY_CONFIG
                });
                else throw new Error('No valid Identity Pool "credential_source" provided, must be either file or url.')
            }
        }
        async retrieveSubjectToken() {
            return this.subjectTokenSupplier.getSubjectToken(this.supplierContext)
        }
    }
    UqB.IdentityPoolClient = rw0
});