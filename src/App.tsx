 import { useState, type FormEvent } from "react";
 import { Loader, Placeholder } from "@aws-amplify/ui-react";
 import "./App.css";
 import { Amplify } from "aws-amplify";
 import type { Schema } from "../amplify/data/resource";
 import { generateClient } from "aws-amplify/data";
import "@aws-amplify/ui-react/styles.css";

// Sử dụng environment variables - bảo mật hơn
const amplifyConfig = {
  auth: {
    user_pool_id: import.meta.env.VITE_USER_POOL_ID,
    user_pool_client_id: import.meta.env.VITE_USER_POOL_CLIENT_ID,
    identity_pool_id: import.meta.env.VITE_IDENTITY_POOL_ID,
    aws_region: import.meta.env.VITE_AWS_REGION || "ap-southeast-1"
  },
  data: {
    url: import.meta.env.VITE_GRAPHQL_ENDPOINT,
    api_key: import.meta.env.VITE_API_KEY,
    aws_region: import.meta.env.VITE_AWS_REGION || "ap-southeast-1",
    default_authorization_type: "API_KEY"
  }
};

// Kiểm tra xem có đủ environment variables không
const requiredEnvVars = [
  'VITE_USER_POOL_ID',
  'VITE_USER_POOL_CLIENT_ID', 
  'VITE_IDENTITY_POOL_ID',
  'VITE_GRAPHQL_ENDPOINT',
  'VITE_API_KEY'
];

const missingVars = requiredEnvVars.filter(varName => !import.meta.env[varName]);

if (missingVars.length > 0) {
  console.error('Missing required environment variables:', missingVars);
  throw new Error('AWS Amplify configuration is incomplete. Please check environment variables.');
}

Amplify.configure(amplifyConfig);
 const amplifyClient = generateClient<Schema>({
  authMode: "userPool",
 });
 function App() {
  const [result, setResult] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData(event.currentTarget);
      const { data, errors } = await 
amplifyClient.queries.askBedrock({
        ingredients: [formData.get("ingredients")?.toString() || ""],
      });
      if (!errors) {
        setResult(data?.body || "No data returned");
      } else {
        console.log(errors);
      }
    } catch (e) {
      alert(`An error occurred: ${e}`);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="app-container">
      <div className="header-container">
        <h1 className="main-header">
          Meet Your Personal
          <br />
          <span className="highlight">Recipe AI</span>
        </h1>
        <p className="description">
          Simply type a few ingredients using the format ingredient1,
          ingredient2, etc., and Recipe AI will generate an all-new 
recipe on
          demand...
        </p>
      </div>
      <form onSubmit={onSubmit} className="form-container">
        <div className="search-container">
          <input
            type="text"
            className="wide-input"
            id="ingredients"
            name="ingredients"
            placeholder="Ingredient1, Ingredient2, Ingredient3,...etc"
          />
          <button type="submit" className="search-button">
            Generate
          </button>
        </div>
      </form>
      <div className="result-container">
        {loading ? (
          <div className="loader-container">
            <p>Loading...</p>
            <Loader size="large" />
            <Placeholder size="large" />
            <Placeholder size="large" />
            <Placeholder size="large" />
          </div>
        ) : (
          result && <p className="result">{result}</p>
        )}
      </div>
    </div>
  );
 }
 export default App