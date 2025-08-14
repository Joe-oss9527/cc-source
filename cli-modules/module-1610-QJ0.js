var QJ0 = E((Qa2) => {
    Object.defineProperty(Qa2, "__esModule", {
        value: !0
    });
    Qa2.CIPHER_SUITES = void 0;
    Qa2.getDefaultRootsData = rJ6;
    var sJ6 = W1("fs");
    Qa2.CIPHER_SUITES = process.env.GRPC_SSL_CIPHER_SUITES;
    var Ba2 = process.env.GRPC_DEFAULT_SSL_ROOTS_FILE_PATH,
        BJ0 = null;

    function rJ6() {
        if (Ba2) {
            if (BJ0 === null) BJ0 = sJ6.readFileSync(Ba2);
            return BJ0
        }
        return null
    }
});