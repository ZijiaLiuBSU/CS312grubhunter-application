import gql from "graphql-tag";
import { customTypeDefs } from "./locations/custom.gql";
import { queryTypeDefs } from "./locations/queries.gql";
import { mutationTypeDefs } from "./locations/mutations.gql";

const typeDefs = gql`
  ${customTypeDefs}

  type Query {
    ${queryTypeDefs}
  }

  type Mutation {
    ${mutationTypeDefs}
  }
`;

export { typeDefs };