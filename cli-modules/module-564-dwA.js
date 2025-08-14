var dwA = E((uwA) => {
    Object.defineProperty(uwA, "__esModule", {
        value: !0
    });
    uwA.ruleSet = void 0;
    var bwA = "required",
        Hz = "fn",
        zz = "argv",
        ni = "ref",
        OwA = !0,
        TwA = "isSet",
        $Q1 = "booleanEquals",
        pi = "error",
        ii = "endpoint",
        cO = "tree",
        ye1 = "PartitionResult",
        ke1 = "getAttr",
        PwA = {
            [bwA]: !1,
            type: "String"
        },
        SwA = {
            [bwA]: !0,
            default: !1,
            type: "Boolean"
        },
        jwA = {
            [ni]: "Endpoint"
        },
        fwA = {
            [Hz]: $Q1,
            [zz]: [{
                [ni]: "UseFIPS"
            }, !0]
        },
        hwA = {
            [Hz]: $Q1,
            [zz]: [{
                [ni]: "UseDualStack"
            }, !0]
        },
        Cz = {},
        ywA = {
            [Hz]: ke1,
            [zz]: [{
                [ni]: ye1
            }, "supportsFIPS"]
        },
        gwA = {
            [ni]: ye1
        },
        kwA = {
            [Hz]: $Q1,
            [zz]: [!0, {
                [Hz]: ke1,
                [zz]: [gwA, "supportsDualStack"]
            }]
        },
        _wA = [fwA],
        xwA = [hwA],
        vwA = [{
            [ni]: "Region"
        }],
        JUQ = {
            version: "1.0",
            parameters: {
                Region: PwA,
                UseDualStack: SwA,
                UseFIPS: SwA,
                Endpoint: PwA
            },
            rules: [{
                conditions: [{
                    [Hz]: TwA,
                    [zz]: [jwA]
                }],
                rules: [{
                    conditions: _wA,
                    error: "Invalid Configuration: FIPS and custom endpoint are not supported",
                    type: pi
                }, {
                    conditions: xwA,
                    error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
                    type: pi
                }, {
                    endpoint: {
                        url: jwA,
                        properties: Cz,
                        headers: Cz
                    },
                    type: ii
                }],
                type: cO
            }, {
                conditions: [{
                    [Hz]: TwA,
                    [zz]: vwA
                }],
                rules: [{
                    conditions: [{
                        [Hz]: "aws.partition",
                        [zz]: vwA,
                        assign: ye1
                    }],
                    rules: [{
                        conditions: [fwA, hwA],
                        rules: [{
                            conditions: [{
                                [Hz]: $Q1,
                                [zz]: [OwA, ywA]
                            }, kwA],
                            rules: [{
                                endpoint: {
                                    url: "https://oidc-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: Cz,
                                    headers: Cz
                                },
                                type: ii
                            }],
                            type: cO
                        }, {
                            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
                            type: pi
                        }],
                        type: cO
                    }, {
                        conditions: _wA,
                        rules: [{
                            conditions: [{
                                [Hz]: $Q1,
                                [zz]: [ywA, OwA]
                            }],
                            rules: [{
                                conditions: [{
                                    [Hz]: "stringEquals",
                                    [zz]: [{
                                        [Hz]: ke1,
                                        [zz]: [gwA, "name"]
                                    }, "aws-us-gov"]
                                }],
                                endpoint: {
                                    url: "https://oidc.{Region}.amazonaws.com",
                                    properties: Cz,
                                    headers: Cz
                                },
                                type: ii
                            }, {
                                endpoint: {
                                    url: "https://oidc-fips.{Region}.{PartitionResult#dnsSuffix}",
                                    properties: Cz,
                                    headers: Cz
                                },
                                type: ii
                            }],
                            type: cO
                        }, {
                            error: "FIPS is enabled but this partition does not support FIPS",
                            type: pi
                        }],
                        type: cO
                    }, {
                        conditions: xwA,
                        rules: [{
                            conditions: [kwA],
                            rules: [{
                                endpoint: {
                                    url: "https://oidc.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: Cz,
                                    headers: Cz
                                },
                                type: ii
                            }],
                            type: cO
                        }, {
                            error: "DualStack is enabled but this partition does not support DualStack",
                            type: pi
                        }],
                        type: cO
                    }, {
                        endpoint: {
                            url: "https://oidc.{Region}.{PartitionResult#dnsSuffix}",
                            properties: Cz,
                            headers: Cz
                        },
                        type: ii
                    }],
                    type: cO
                }],
                type: cO
            }, {
                error: "Invalid Configuration: Missing Region",
                type: pi
            }]
        };
    uwA.ruleSet = JUQ
});