import { describe, expect, it } from 'vitest';
import { tm } from '@/components/tenderbase/tender-management-content';

describe('Tender Management additional features', () => {
  it('supports up to 3 team members as specified in the supplied reference', () => {
    expect(tm.workspace.teamMemberLimit).toBe(3);
  });
});