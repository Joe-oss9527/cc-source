var s3A = E((n3A) => {
    Object.defineProperty(n3A, "__esModule", {
        value: !0
    });
    n3A.ruleSet = void 0;
    var c3A = "required",
        Zz = "fn",
        Dz = "argv",
        Qi = "ref",
        _3A = !0,
        x3A = "isSet",
        j91 = "booleanEquals",
        Ai = "error",
        Bi = "endpoint",
        _O = "tree",
        us1 = "PartitionResult",
        ms1 = "getAttr",
        v3A = {
            [c3A]: !1,
            type: "String"
        },
        b3A = {
            [c3A]: !0,
            default: !1,
            type: "Boolean"
        },
        f3A = {
            [Qi]: "Endpoint"
        },
        l3A = {
            [Zz]: j91,
            [Dz]: [{
                [Qi]: "UseFIPS"
            }, !0]
        },
        p3A = {
            [Zz]: j91,
            [Dz]: [{
                [Qi]: "UseDualStack"
            }, !0]
        },
        Qz = {},
        h3A = {
            [Zz]: ms1,
            [Dz]: [{
                [Qi]: us1
            }, "supportsFIPS"]
        },
        i3A = {
            [Qi]: us1
        },
        g3A = {
            [Zz]: j91,
            [Dz]: [!0, {
                [Zz]: ms1,
                [Dz]: [i3A, "supportsDualStack"]
            }]
        },
        u3A = [l3A],
        m3A = [p3A],
        d3A = [{
            [Qi]: "Region"
        }],
        bAQ = {
            version: "1.0",
            parameters: {
                Region: v3A,
                UseDualStack: b3A,
                UseFIPS: b3A,
                Endpoint: v3A
            },
            rules: [{
                conditions: [{
                    [Zz]: x3A,
                    [Dz]: [f3A]
                }],
                rules: [{
                    conditions: u3A,
                    error: "Invalid Configuration: FIPS and custom endpoint are not supported",
                    type: Ai
                }, {
                    conditions: m3A,
                    error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
                    type: Ai
                }, {
                    endpoint: {
                        url: f3A,
                        properties: Qz,
                        headers: Qz
                    },
                    type: Bi
                }],
                type: _O
            }, {
                conditions: [{
                    [Zz]: x3A,
                    [Dz]: d3A
                }],
                rules: [{
                    conditions: [{
                        [Zz]: "aws.partition",
                        [Dz]: d3A,
                        assign: us1
                    }],
                    rules: [{
                        conditions: [l3A, p3A],
                        rules: [{
                            conditions: [{
                                [Zz]: j91,
                                [Dz]: [_3A, h3A]
                            }, g3A],
                            rules: [{
                                endpoint: {
                                    url: "https://portal.sso-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: Qz,
                                    headers: Qz
                                },
                                type: Bi
                            }],
                            type: _O
                        }, {
                            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
                            type: Ai
                        }],
                        type: _O
                    }, {
                        conditions: u3A,
                        rules: [{
                            conditions: [{
                                [Zz]: j91,
                                [Dz]: [h3A, _3A]
                            }],
                            rules: [{
                                conditions: [{
                                    [Zz]: "stringEquals",
                                    [Dz]: [{
                                        [Zz]: ms1,
                                        [Dz]: [i3A, "name"]
                                    }, "aws-us-gov"]
                                }],
                                endpoint: {
                                    url: "https://portal.sso.{Region}.amazonaws.com",
                                    properties: Qz,
                                    headers: Qz
                                },
                                type: Bi
                            }, {
                                endpoint: {
                                    url: "https://portal.sso-fips.{Region}.{PartitionResult#dnsSuffix}",
                                    properties: Qz,
                                    headers: Qz
                                },
                                type: Bi
                            }],
                            type: _O
                        }, {
                            error: "FIPS is enabled but this partition does not support FIPS",
                            type: Ai
                        }],
                        type: _O
                    }, {
                        conditions: m3A,
                        rules: [{
                            conditions: [g3A],
                            rules: [{
                                endpoint: {
                                    url: "https://portal.sso.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: Qz,
                                    headers: Qz
                                },
                                type: Bi
                            }],
                            type: _O
                        }, {
                            error: "DualStack is enabled but this partition does not support DualStack",
                            type: Ai
                        }],
                        type: _O
                    }, {
                        endpoint: {
                            url: "https://portal.sso.{Region}.{PartitionResult#dnsSuffix}",
                            properties: Qz,
                            headers: Qz
                        },
                        type: Bi
                    }],
                    type: _O
                }],
                type: _O
            }, {
                error: "Invalid Configuration: Missing Region",
                type: Ai
            }]
        };
    n3A.ruleSet = bAQ
});