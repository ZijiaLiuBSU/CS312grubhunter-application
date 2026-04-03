import { queryResolvers } from "./locations/queries";
import { mutationResolvers } from "./locations/mutations";

const resolvers = {
  Query: {
    ...queryResolvers,
  },
  Mutation: {
    ...mutationResolvers,
  },
};

export { resolvers };