import { gql, useQuery } from '@apollo/client';
import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client';
import fs from 'fs';

const CHARACTER_QUERY = gql`
  query GetCharacter($id: ID!) {
    character(id: $id) {
      id
      name
      status
      species
      type
      gender
    }
  }
`;

const client = new ApolloClient({
  link: new HttpLink({ uri: 'https://rickandmortyapi.com/graphql' }),
  cache: new InMemoryCache(),
});

const App = ({id}) => {
  const { loading, error, data } = useQuery(CHARACTER_QUERY, {
    variables: { id }
  });

  if (loading) return "Loading...";
  if (error) return `Error: ${error.message}`;

  fs.writeFileSync("users.json", JSON.stringify(data, null, 2));
  console.log("✅ Output written to users.json");
};

App(2);