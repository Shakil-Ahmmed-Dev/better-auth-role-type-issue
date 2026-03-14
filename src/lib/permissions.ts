import { createAccessControl } from 'better-auth/plugins/access'
import { defaultStatements, adminAc, memberAc } from 'better-auth/plugins/organization/access'

const statement = {
    ...defaultStatements,
    "transaction": ["create", "read", "update", "delete"],
} as const;

export const ac = createAccessControl(statement);

const admin = ac.newRole({
    ...adminAc.statements,
    "transaction": ["create", "read", "update", "delete"],
});

const member = ac.newRole({
    ...memberAc.statements,
    "transaction": ["read"],
});

export const roles = { admin, member }