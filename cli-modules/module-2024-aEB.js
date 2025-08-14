var aEB = E((X08) => {
    var {
        URL: W08,
        URLSearchParams: J08
    } = iEB(), w$ = xU0(), nEB = Cx1(), $x1 = {
        Array,
        Object,
        Promise,
        String,
        TypeError
    };
    W08.install($x1, ["Window"]);
    J08.install($x1, ["Window"]);
    X08.URL = $x1.URL;
    X08.URLSearchParams = $x1.URLSearchParams;
    X08.parseURL = w$.parseURL;
    X08.basicURLParse = w$.basicURLParse;
    X08.serializeURL = w$.serializeURL;
    X08.serializePath = w$.serializePath;
    X08.serializeHost = w$.serializeHost;
    X08.serializeInteger = w$.serializeInteger;
    X08.serializeURLOrigin = w$.serializeURLOrigin;
    X08.setTheUsername = w$.setTheUsername;
    X08.setThePassword = w$.setThePassword;
    X08.cannotHaveAUsernamePasswordPort = w$.cannotHaveAUsernamePasswordPort;
    X08.hasAnOpaquePath = w$.hasAnOpaquePath;
    X08.percentDecodeString = nEB.percentDecodeString;
    X08.percentDecodeBytes = nEB.percentDecodeBytes
});