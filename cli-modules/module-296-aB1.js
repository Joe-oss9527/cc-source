var aB1 = E((Dr0) => {
    Object.defineProperty(Dr0, "__esModule", {
        value: !0
    });
    Dr0.StatsigMetadataProvider = Dr0.SDK_VERSION = void 0;
    Dr0.SDK_VERSION = "3.12.1";
    var bi1 = {
        sdkVersion: Dr0.SDK_VERSION,
        sdkType: "js-mono"
    };
    Dr0.StatsigMetadataProvider = {
        get: () => bi1,
        add: (A) => {
            bi1 = Object.assign(Object.assign({}, bi1), A)
        }
    }
});