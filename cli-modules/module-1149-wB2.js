var wB2 = E((EB2) => {
    Object.defineProperty(EB2, "__esModule", {
        value: !0
    });
    EB2.checkUrl = void 0;
    var HX4 = Z9(),
        zX4 = "169.254.170.2",
        EX4 = "169.254.170.23",
        UX4 = "[fd00:ec2::23]",
        wX4 = (A, B) => {
            if (A.protocol === "https:") return;
            if (A.hostname === zX4 || A.hostname === EX4 || A.hostname === UX4) return;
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
            throw new HX4.CredentialsProviderError(`URL not accepted. It must either be HTTPS or match one of the following:
  - loopback CIDR 127.0.0.0/8 or [::1/128]
  - ECS container host 169.254.170.2
  - EKS container host 169.254.170.23 or [fd00:ec2::23]`, {
                logger: B
            })
        };
    EB2.checkUrl = wX4
});