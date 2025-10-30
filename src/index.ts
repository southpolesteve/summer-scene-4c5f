import { Container, getContainer } from '@cloudflare/containers';
import { env } from 'cloudflare:workers';

export class CronContainer extends Container {
  sleepAfter = '10s';

  override onStart() {
    console.log('Starting container');
  }

  override onStop() {
    console.log('Contianer Stopped');
  }
}

export default {
  async fetch(): Promise<Response> {
    let container = getContainer(env.CRON_CONTAINER);
    let random = Math.random().toString(36)
    console.log("Called with random value: ", random)
    await container.start({
      envVars: {
        RANDOM: random
      }
    })
    return new Response(`Started container with ${random}`);
  },


};
