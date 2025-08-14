var SU2 = E((TU2) => {
    Object.defineProperty(TU2, "__esModule", {
        value: !0
    });
    TU2.ruleSet = void 0;
    var LU2 = "required",
        YE = "fn",
        WE = "argv",
        Uo = "ref",
        KU2 = !0,
        CU2 = "isSet",
        J51 = "booleanEquals",
        zo = "error",
        Eo = "endpoint",
        YP = "tree",
        QG0 = "PartitionResult",
        ZG0 = "getAttr",
        HU2 = {
            [LU2]: !1,
            type: "String"
        },
        zU2 = {
            [LU2]: !0,
            default: !1,
            type: "Boolean"
        },
        EU2 = {
            [Uo]: "Endpoint"
        },
        MU2 = {
            [YE]: J51,
            [WE]: [{
                [Uo]: "UseFIPS"
            }, !0]
        },
        RU2 = {
            [YE]: J51,
            [WE]: [{
                [Uo]: "UseDualStack"
            }, !0]
        },
        IE = {},
        UU2 = {
            [YE]: ZG0,
            [WE]: [{
                [Uo]: QG0
            }, "supportsFIPS"]
        },
        OU2 = {
            [Uo]: QG0
        },
        wU2 = {
            [YE]: J51,
            [WE]: [!0, {
                [YE]: ZG0,
                [WE]: [OU2, "supportsDualStack"]
            }]
        },
        $U2 = [MU2],
        qU2 = [RU2],
        NU2 = [{
            [Uo]: "Region"
        }],
        wd4 = {
            version: "1.0",
            parameters: {
                Region: HU2,
                UseDualStack: zU2,
                UseFIPS: zU2,
                Endpoint: HU2
            },
            rules: [{
                conditions: [{
                    [YE]: CU2,
                    [WE]: [EU2]
                }],
                rules: [{
                    conditions: $U2,
                    error: "Invalid Configuration: FIPS and custom endpoint are not supported",
                    type: zo
                }, {
                    conditions: qU2,
                    error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
                    type: zo
                }, {
                    endpoint: {
                        url: EU2,
                        properties: IE,
                        headers: IE
                    },
                    type: Eo
                }],
                type: YP
            }, {
                conditions: [{
                    [YE]: CU2,
                    [WE]: NU2
                }],
                rules: [{
                    conditions: [{
                        [YE]: "aws.partition",
                        [WE]: NU2,
                        assign: QG0
                    }],
                    rules: [{
                        conditions: [MU2, RU2],
                        rules: [{
                            conditions: [{
                                [YE]: J51,
                                [WE]: [KU2, UU2]
                            }, wU2],
                            rules: [{
                                endpoint: {
                                    url: "https://oidc-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: IE,
                                    headers: IE
                                },
                                type: Eo
                            }],
                            type: YP
                        }, {
                            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
                            type: zo
                        }],
                        type: YP
                    }, {
                        conditions: $U2,
                        rules: [{
                            conditions: [{
                                [YE]: J51,
                                [WE]: [UU2, KU2]
                            }],
                            rules: [{
                                conditions: [{
                                    [YE]: "stringEquals",
                                    [WE]: [{
                                        [YE]: ZG0,
                                        [WE]: [OU2, "name"]
                                    }, "aws-us-gov"]
                                }],
                                endpoint: {
                                    url: "https://oidc.{Region}.amazonaws.com",
                                    properties: IE,
                                    headers: IE
                                },
                                type: Eo
                            }, {
                                endpoint: {
                                    url: "https://oidc-fips.{Region}.{PartitionResult#dnsSuffix}",
                                    properties: IE,
                                    headers: IE
                                },
                                type: Eo
                            }],
                            type: YP
                        }, {
                            error: "FIPS is enabled but this partition does not support FIPS",
                            type: zo
                        }],
                        type: YP
                    }, {
                        conditions: qU2,
                        rules: [{
                            conditions: [wU2],
                            rules: [{
                                endpoint: {
                                    url: "https://oidc.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: IE,
                                    headers: IE
                                },
                                type: Eo
                            }],
                            type: YP
                        }, {
                            error: "DualStack is enabled but this partition does not support DualStack",
                            type: zo
                        }],
                        type: YP
                    }, {
                        endpoint: {
                            url: "https://oidc.{Region}.{PartitionResult#dnsSuffix}",
                            properties: IE,
                            headers: IE
                        },
                        type: Eo
                    }],
                    type: YP
                }],
                type: YP
            }, {
                error: "Invalid Configuration: Missing Region",
                type: zo
            }]
        };
    TU2.ruleSet = wd4
});