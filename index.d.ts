interface Options {
  host?: string;
  port: number;
  timeout?: number;
}

function portReady(options: number | Options): Promise<number>;

export = portReady;
