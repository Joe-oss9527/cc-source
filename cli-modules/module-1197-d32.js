var d32 = E((m32) => {
    Object.defineProperty(m32, "__esModule", {
        value: !0
    });
    m32.propertyProviderChain = m32.createCredentialChain = void 0;
    var w$4 = Z9(),
        $$4 = (...A) => {
            let B = -1,
                Z = Object.assign(async (D) => {
                    let G = await m32.propertyProviderChain(...A)(D);
                    if (!G.expiration && B !== -1) G.expiration = new Date(Date.now() + B);
                    return G
                }, {
                    expireAfter(D) {
                        if (D < 300000) throw new Error("@aws-sdk/credential-providers - createCredentialChain(...).expireAfter(ms) may not be called with a duration lower than five minutes.");
                        return B = D, Z
                    }
                });
            return Z
        };
    m32.createCredentialChain = $$4;
    var q$4 = (...A) => async (B) => {
        if (A.length === 0) throw new w$4.ProviderError("No providers in chain");
        let Q;
        for (let Z of A) try {
            return await Z(B)
        } catch (D) {
            if (Q = D, D?.tryNextLink) continue;
            throw D
        }
        throw Q
    };
    m32.propertyProviderChain = q$4
});