import { buildRegistry } from "../schema";
import { agilentPack } from "./agilent";
import { shimadzuPack, thermofisherPack } from "./planned";
import { watersPack } from "./waters";

/**
 * Single registration point. Adding a brand means adding a pack here;
 * components never branch on a manufacturer name.
 */
export const registry = buildRegistry([watersPack, agilentPack, shimadzuPack, thermofisherPack]);
