var KO = E((Kf0) => {
    Object.defineProperty(Kf0, "__esModule", {
        value: !0
    });
    var cJ1 = EA(),
        vc1 = vG(),
        YG9 = v21(),
        WG9 = nH(),
        JG9 = eq(),
        bc1 = [];

    function XG9(A) {
        let B = {};
        return A.forEach((Q) => {
            let {
                name: Z
            } = Q, D = B[Z];
            if (D && !D.isDefaultInstance && Q.isDefaultInstance) return;
            B[Z] = Q
        }), Object.keys(B).map((Q) => B[Q])
    }

    function VG9(A) {
        let B = A.defaultIntegrations || [],
            Q = A.integrations;
        B.forEach((F) => {
            F.isDefaultInstance = !0
        });
        let Z;
        if (Array.isArray(Q)) Z = [...B, ...Q];
        else if (typeof Q === "function") Z = cJ1.arrayify(Q(B));
        else Z = B;
        let D = XG9(Z),
            G = zG9(D, (F) => F.name === "Debug");
        if (G !== -1) {
            let [F] = D.splice(G, 1);
            D.push(F)
        }
        return D
    }

    function KG9(A, B) {
        let Q = {};
        return B.forEach((Z) => {
            if (Z) Vf0(A, Z, Q)
        }), Q
    }

    function CG9(A, B) {
        for (let Q of B)
            if (Q && Q.afterAllSetup) Q.afterAllSetup(A)
    }

    function Vf0(A, B, Q) {
        if (Q[B.name]) {
            vc1.DEBUG_BUILD && cJ1.logger.log(`Integration skipped because it was already installed: ${B.name}`);
            return
        }
        if (Q[B.name] = B, bc1.indexOf(B.name) === -1) B.setupOnce(YG9.addGlobalEventProcessor, JG9.getCurrentHub), bc1.push(B.name);
        if (B.setup && typeof B.setup === "function") B.setup(A);
        if (A.on && typeof B.preprocessEvent === "function") {
            let Z = B.preprocessEvent.bind(B);
            A.on("preprocessEvent", (D, G) => Z(D, G, A))
        }
        if (A.addEventProcessor && typeof B.processEvent === "function") {
            let Z = B.processEvent.bind(B),
                D = Object.assign((G, F) => Z(G, F, A), {
                    id: B.name
                });
            A.addEventProcessor(D)
        }
        vc1.DEBUG_BUILD && cJ1.logger.log(`Integration installed: ${B.name}`)
    }

    function HG9(A) {
        let B = WG9.getClient();
        if (!B || !B.addIntegration) {
            vc1.DEBUG_BUILD && cJ1.logger.warn(`Cannot add integration "${A.name}" because no SDK Client is available.`);
            return
        }
        B.addIntegration(A)
    }

    function zG9(A, B) {
        for (let Q = 0; Q < A.length; Q++)
            if (B(A[Q]) === !0) return Q;
        return -1
    }

    function EG9(A, B) {
        return Object.assign(function Q(...Z) {
            return B(...Z)
        }, {
            id: A
        })
    }

    function UG9(A) {
        return A
    }
    Kf0.addIntegration = HG9;
    Kf0.afterSetupIntegrations = CG9;
    Kf0.convertIntegrationFnToClass = EG9;
    Kf0.defineIntegration = UG9;
    Kf0.getIntegrationsToSetup = VG9;
    Kf0.installedIntegrations = bc1;
    Kf0.setupIntegration = Vf0;
    Kf0.setupIntegrations = KG9
});