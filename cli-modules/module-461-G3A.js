var G3A = E((Z3A) => {
    Object.defineProperty(Z3A, "__esModule", {
        value: !0
    });
    Z3A.checkUrl = void 0;
    var T0Q = Z9(),
        P0Q = "169.254.170.2",
        S0Q = "169.254.170.23",
        j0Q = "[fd00:ec2::23]",
        y0Q = (A, B) => {
            if (A.protocol === "https:") return;
            if (A.hostname === P0Q || A.hostname === S0Q || A.hostname === j0Q) return;
            if (A.hostname.includes("[")) {
                if (A.hostname === "[::1]" || A.hostname === "[0000:0000:0000:0000:0000:0000:0000:0001]") return
            } else {
                if (A.hostname === "localhost") return;
                let Q = A.hostname.split("."),
                    Z = (D) => {
                        let G = parseInt(D, 10);
                        return 0 <= G && G <= 255
                    };
                if (Q[0] === "127" && Z(Q[1]) && Z(Q[2]) && Z(Q[3]) && Q.length === 4) return
            }
            throw new T0Q.CredentialsProviderError(`URL not accepted. It must either be HTTPS or match one of the following:
  - loopback CIDR 127.0.0.0/8 or [::1/128]
  - ECS container host 169.254.170.2
  - EKS container host 169.254.170.23 or [fd00:ec2::23]`, {
                logger: B
            })
        };
    Z3A.checkUrl = y0Q
});