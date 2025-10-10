declare module "*.json" {
  const value: any;
  export default value;
}

declare module "../amplify_outputs.json" {
  const outputs: {
    version: string;
    auth: {
      user_pool_id: string;
      user_pool_client_id: string;
      identity_pool_id: string;
      user_pool_region: string;
      password_policy: any;
      unauthenticated_identities_enabled: boolean;
    };
    data: {
      url: string;
      default_authorization_type: string;
      region: string;
      api_key: string;
    };
    custom: any;
  };
  export default outputs;
}
