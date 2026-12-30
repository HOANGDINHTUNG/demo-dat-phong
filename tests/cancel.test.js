import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from './helper.js';

const NOW = '2030-01-15T10:00';

test('tiêu chí 1: hủy lịch chưa bắt đầu thì được', async (t) => {
  const app = await startApp(t, NOW);
  const { body: booking } = await app.book('2030-01-15', '11:00', '12:00');

  const res = await app.cancel(booking.id);

  assert.equal(res.status, 200);
  assert.equal((await app.list())[0].status, 'Đã hủy');
});

test('tiêu chí 2: hủy lịch đã qua bị từ chối', async (t) => {
  const app = await startApp(t, NOW);
  const { body: booking } = await app.book('2030-01-14', '11:00', '12:00');

  const res = await app.cancel(booking.id);

  assert.equal(res.status, 409);
  assert.equal((await app.list())[0].status, 'Đã đặt');
});

test('tiêu chí 3: hủy lịch bắt đầu đúng lúc này bị từ chối', async (t) => {
  const app = await startApp(t, NOW);
  const { body: booking } = await app.book('2030-01-15', '10:00', '11:00');

  const res = await app.cancel(booking.id);

  assert.equal(res.status, 409);
  assert.equal((await app.list())[0].status, 'Đã đặt');
});
