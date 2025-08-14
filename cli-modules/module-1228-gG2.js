var gG2 = E((fG2) => {
    Object.defineProperty(fG2, "__esModule", {
        value: !0
    });
    fG2.ruleSet = void 0;
    var _G2 = "required",
        oz = "fn",
        tz = "argv",
        xr = "ref",
        LG2 = !0,
        MG2 = "isSet",
        b81 = "booleanEquals",
        kr = "error",
        _r = "endpoint",
        aT = "tree",
        n30 = "PartitionResult",
        a30 = "getAttr",
        RG2 = {
            [_G2]: !1,
            type: "String"
        },
        OG2 = {
            [_G2]: !0,
            default: !1,
            type: "Boolean"
        },
        TG2 = {
            [xr]: "Endpoint"
        },
        xG2 = {
            [oz]: b81,
            [tz]: [{
                [xr]: "UseFIPS"
            }, !0]
        },
        vG2 = {
            [oz]: b81,
            [tz]: [{
                [xr]: "UseDualStack"
            }, !0]
        },
        rz = {},
        PG2 = {
            [oz]: a30,
            [tz]: [{
                [xr]: n30
            }, "supportsFIPS"]
        },
        bG2 = {
            [xr]: n30
        },
        SG2 = {
            [oz]: b81,
            [tz]: [!0, {
                [oz]: a30,
                [tz]: [bG2, "supportsDualStack"]
            }]
        },
        jG2 = [xG2],
        yG2 = [vG2],
        kG2 = [{
            [xr]: "Region"
        }],
        xR4 = {
            version: "1.0",
            parameters: {
                Region: RG2,
                UseDualStack: OG2,
                UseFIPS: OG2,
                Endpoint: RG2
            },
            rules: [{
                conditions: [{
                    [oz]: MG2,
                    [tz]: [TG2]
                }],
                rules: [{
                    conditions: jG2,
                    error: "Invalid Configuration: FIPS and custom endpoint are not supported",
                    type: kr
                }, {
                    conditions: yG2,
                    error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
                    type: kr
                }, {
                    endpoint: {
                        url: TG2,
                        properties: rz,
                        headers: rz
                    },
                    type: _r
                }],
                type: aT
            }, {
                conditions: [{
                    [oz]: MG2,
                    [tz]: kG2
                }],
                rules: [{
                    conditions: [{
                        [oz]: "aws.partition",
                        [tz]: kG2,
                        assign: n30
                    }],
                    rules: [{
                        conditions: [xG2, vG2],
                        rules: [{
                            conditions: [{
                                [oz]: b81,
                                [tz]: [LG2, PG2]
                            }, SG2],
                            rules: [{
                                endpoint: {
                                    url: "https://portal.sso-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: rz,
                                    headers: rz
                                },
                                type: _r
                            }],
                            type: aT
                        }, {
                            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
                            type: kr
                        }],
                        type: aT
                    }, {
                        conditions: jG2,
                        rules: [{
                            conditions: [{
                                [oz]: b81,
                                [tz]: [PG2, LG2]
                            }],
                            rules: [{
                                conditions: [{
                                    [oz]: "stringEquals",
                                    [tz]: [{
                                        [oz]: a30,
                                        [tz]: [bG2, "name"]
                                    }, "aws-us-gov"]
                                }],
                                endpoint: {
                                    url: "https://portal.sso.{Region}.amazonaws.com",
                                    properties: rz,
                                    headers: rz
                                },
                                type: _r
                            }, {
                                endpoint: {
                                    url: "https://portal.sso-fips.{Region}.{PartitionResult#dnsSuffix}",
                                    properties: rz,
                                    headers: rz
                                },
                                type: _r
                            }],
                            type: aT
                        }, {
                            error: "FIPS is enabled but this partition does not support FIPS",
                            type: kr
                        }],
                        type: aT
                    }, {
                        conditions: yG2,
                        rules: [{
                            conditions: [SG2],
                            rules: [{
                                endpoint: {
                                    url: "https://portal.sso.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: rz,
                                    headers: rz
                                },
                                type: _r
                            }],
                            type: aT
                        }, {
                            error: "DualStack is enabled but this partition does not support DualStack",
                            type: kr
                        }],
                        type: aT
                    }, {
                        endpoint: {
                            url: "https://portal.sso.{Region}.{PartitionResult#dnsSuffix}",
                            properties: rz,
                            headers: rz
                        },
                        type: _r
                    }],
                    type: aT
                }],
                type: aT
            }, {
                error: "Invalid Configuration: Missing Region",
                type: kr
            }]
        };
    fG2.ruleSet = xR4
});