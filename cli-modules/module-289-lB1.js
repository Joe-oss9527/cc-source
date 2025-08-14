var lB1 = E((gs0) => {
    Object.defineProperty(gs0, "__esModule", {
        value: !0
    });
    gs0.NetworkParam = gs0.NetworkDefault = gs0.Endpoint = void 0;
    gs0.Endpoint = {
        _initialize: "initialize",
        _rgstr: "rgstr",
        _download_config_specs: "download_config_specs"
    };
    gs0.NetworkDefault = {
        [gs0.Endpoint._rgstr]: "https://prodregistryv2.org/v1",
        [gs0.Endpoint._initialize]: "https://featureassets.org/v1",
        [gs0.Endpoint._download_config_specs]: "https://api.statsigcdn.com/v1"
    };
    gs0.NetworkParam = {
        EventCount: "ec",
        SdkKey: "k",
        SdkType: "st",
        SdkVersion: "sv",
        Time: "t",
        SessionID: "sid",
        StatsigEncoded: "se",
        IsGzipped: "gz"
    }
});