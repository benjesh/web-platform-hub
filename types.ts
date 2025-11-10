
import { ReactElement } from 'react';

export interface Platform {
  id: string;
  name: string;
  url: string;
  logo: ReactElement;
  bgColor: string;
  hoverColor: string;
}
   