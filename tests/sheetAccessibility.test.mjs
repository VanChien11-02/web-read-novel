import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createScrollLockManager,
  shouldCloseOnEscape,
  resolveFocusTrapTarget,
} from '../src/utils/sheetAccessibility.js';

test('scroll lock restores prior overflow only after last sheet unlocks', () => {
  const manager = createScrollLockManager();
  const fakeBody = { style: { overflow: 'auto' } };

  manager.lock(fakeBody);
  assert.equal(fakeBody.style.overflow, 'hidden');
  assert.equal(manager.getCount(), 1);

  manager.lock(fakeBody);
  assert.equal(manager.getCount(), 2);

  manager.unlock(fakeBody);
  assert.equal(fakeBody.style.overflow, 'hidden');
  assert.equal(manager.getCount(), 1);

  manager.unlock(fakeBody);
  assert.equal(fakeBody.style.overflow, 'auto');
  assert.equal(manager.getCount(), 0);
});

test('unlock below zero is a safe no-op', () => {
  const manager = createScrollLockManager();
  const fakeBody = { style: { overflow: '' } };
  manager.unlock(fakeBody);
  assert.equal(fakeBody.style.overflow, '');
  assert.equal(manager.getCount(), 0);
});

test('shouldCloseOnEscape only triggers when sheet is open and key is Escape', () => {
  assert.equal(shouldCloseOnEscape({ key: 'Escape', defaultPrevented: false }, true), true);
  assert.equal(shouldCloseOnEscape({ key: 'Escape', defaultPrevented: true }, true), false);
  assert.equal(shouldCloseOnEscape({ key: 'Enter', defaultPrevented: false }, true), false);
  assert.equal(shouldCloseOnEscape({ key: 'Escape', defaultPrevented: false }, false), false);
});

test('resolveFocusTrapTarget wraps Tab from last to first and Shift+Tab from first/panel to last', () => {
  const first = { id: 'first' };
  const middle = { id: 'middle' };
  const last = { id: 'last' };
  const panel = { id: 'panel' };
  const items = [first, middle, last];

  assert.equal(resolveFocusTrapTarget(items, last, false), first);
  assert.equal(resolveFocusTrapTarget(items, first, true), last);
  assert.equal(resolveFocusTrapTarget(items, panel, true), last);
  assert.equal(resolveFocusTrapTarget(items, panel, false), first);
  assert.equal(resolveFocusTrapTarget(items, middle, false), null);
  assert.equal(resolveFocusTrapTarget([], panel, false), panel);
});
