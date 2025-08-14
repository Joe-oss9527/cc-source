var QP1 = E((en2) => {
    Object.defineProperty(en2, "__esModule", {
        value: !0
    });
    en2.CallCredentials = void 0;
    var tW0 = GJ();

    function aJ6(A) {
        return "getRequestHeaders" in A && typeof A.getRequestHeaders === "function"
    }
    class Et {
        static createFromMetadataGenerator(A) {
            return new eW0(A)
        }
        static createFromGoogleCredential(A) {
            return Et.createFromMetadataGenerator((B, Q) => {
                let Z;
                if (aJ6(A)) Z = A.getRequestHeaders(B.service_url);
                else Z = new Promise((D, G) => {
                    A.getRequestMetadata(B.service_url, (F, I) => {
                        if (F) {
                            G(F);
                            return
                        }
                        if (!I) {
                            G(new Error("Headers not set by metadata plugin"));
                            return
                        }
                        D(I)
                    })
                });
                Z.then((D) => {
                    let G = new tW0.Metadata;
                    for (let F of Object.keys(D)) G.add(F, D[F]);
                    Q(null, G)
                }, (D) => {
                    Q(D)
                })
            })
        }
        static createEmpty() {
            return new AJ0
        }
    }
    en2.CallCredentials = Et;
    class BP1 extends Et {
        constructor(A) {
            super();
            this.creds = A
        }
        async generateMetadata(A) {
            let B = new tW0.Metadata,
                Q = await Promise.all(this.creds.map((Z) => Z.generateMetadata(A)));
            for (let Z of Q) B.merge(Z);
            return B
        }
        compose(A) {
            return new BP1(this.creds.concat([A]))
        }
        _equals(A) {
            if (this === A) return !0;
            if (A instanceof BP1) return this.creds.every((B, Q) => B._equals(A.creds[Q]));
            else return !1
        }
    }
    class eW0 extends Et {
        constructor(A) {
            super();
            this.metadataGenerator = A
        }
        generateMetadata(A) {
            return new Promise((B, Q) => {
                this.metadataGenerator(A, (Z, D) => {
                    if (D !== void 0) B(D);
                    else Q(Z)
                })
            })
        }
        compose(A) {
            return new BP1([this, A])
        }
        _equals(A) {
            if (this === A) return !0;
            if (A instanceof eW0) return this.metadataGenerator === A.metadataGenerator;
            else return !1
        }
    }
    class AJ0 extends Et {
        generateMetadata(A) {
            return Promise.resolve(new tW0.Metadata)
        }
        compose(A) {
            return A
        }
        _equals(A) {
            return A instanceof AJ0
        }
    }
});