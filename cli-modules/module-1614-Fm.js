var Fm = E((Ka2) => {
    Object.defineProperty(Ka2, "__esModule", {
        value: !0
    });
    Ka2.createChildChannelControlHelper = LX6;
    Ka2.registerLoadBalancerType = MX6;
    Ka2.registerDefaultLoadBalancerType = RX6;
    Ka2.createLoadBalancer = OX6;
    Ka2.isLoadBalancerNameRegistered = TX6;
    Ka2.parseLoadBalancingConfig = Va2;
    Ka2.getDefaultConfig = PX6;
    Ka2.selectLbConfigFromList = SX6;
    var qX6 = G7(),
        NX6 = b6();

    function LX6(A, B) {
        var Q, Z, D, G, F, I, Y, W, J, X;
        return {
            createSubchannel: (Z = (Q = B.createSubchannel) === null || Q === void 0 ? void 0 : Q.bind(B)) !== null && Z !== void 0 ? Z : A.createSubchannel.bind(A),
            updateState: (G = (D = B.updateState) === null || D === void 0 ? void 0 : D.bind(B)) !== null && G !== void 0 ? G : A.updateState.bind(A),
            requestReresolution: (I = (F = B.requestReresolution) === null || F === void 0 ? void 0 : F.bind(B)) !== null && I !== void 0 ? I : A.requestReresolution.bind(A),
            addChannelzChild: (W = (Y = B.addChannelzChild) === null || Y === void 0 ? void 0 : Y.bind(B)) !== null && W !== void 0 ? W : A.addChannelzChild.bind(A),
            removeChannelzChild: (X = (J = B.removeChannelzChild) === null || J === void 0 ? void 0 : J.bind(B)) !== null && X !== void 0 ? X : A.removeChannelzChild.bind(A)
        }
    }
    var Ix = {},
        m31 = null;

    function MX6(A, B, Q) {
        Ix[A] = {
            LoadBalancer: B,
            LoadBalancingConfig: Q
        }
    }

    function RX6(A) {
        m31 = A
    }

    function OX6(A, B) {
        let Q = A.getLoadBalancerName();
        if (Q in Ix) return new Ix[Q].LoadBalancer(B);
        else return null
    }

    function TX6(A) {
        return A in Ix
    }

    function Va2(A) {
        let B = Object.keys(A);
        if (B.length !== 1) throw new Error("Provided load balancing config has multiple conflicting entries");
        let Q = B[0];
        if (Q in Ix) try {
            return Ix[Q].LoadBalancingConfig.createFromJson(A[Q])
        } catch (Z) {
            throw new Error(`${Q}: ${Z.message}`)
        } else throw new Error(`Unrecognized load balancing config name ${Q}`)
    }

    function PX6() {
        if (!m31) throw new Error("No default load balancer type registered");
        return new Ix[m31].LoadBalancingConfig
    }

    function SX6(A, B = !1) {
        for (let Q of A) try {
            return Va2(Q)
        } catch (Z) {
            qX6.log(NX6.LogVerbosity.DEBUG, "Config parsing failed with error", Z.message);
            continue
        }
        if (B)
            if (m31) return new Ix[m31].LoadBalancingConfig;
            else return null;
        else return null
    }
});