import { Component, signal } from '@angular/core';
import { CarouselComponent, CarouselImage } from '../carousel/carousel.component';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  standalone: true,
  imports: [CarouselComponent],
})
export class DashboardComponent {
  zygardenLoaded = signal(false);
  chatappLoaded = signal(false);
  sleepLoaded = signal(false);
  replayLoaded = signal(false);

  zygardenImages: CarouselImage[] = [
    {
      src: 'assets/images/zygardentrainerhub.png',
      alt: 'Zygarden trainer hub',
      link: 'https://zygarden.gg',
    },
    {
      src: 'assets/images/zygardentournamenthome.png',
      alt: 'Zygarden tournament home',
      link: 'https://zygarden.gg/tournaments/community/019cddbb-5a32-439c-9465-9bd39a4566b2/tournament/019e5d13-927a-495b-8026-b6988e48fe22',
    },
    {
      src: 'assets/images/zygardentusslebracket.png',
      alt: 'Zygarden Tussle Summer Cup bracket',
      link: 'https://zygarden.gg/tournaments/community/019ce118-e847-4e9d-9830-260da60b6152/tournament/019da4da-decc-4e92-8ce3-8b759ecaaccb?isPublic=true',
    },
    {
      src: 'assets/images/zygardentournamentstandings.png',
      alt: 'Zygarden standings',
      link: 'https://zygarden.gg/tournaments/community/019cddbb-5a32-439c-9465-9bd39a4566b2/tournament/019e5d13-927a-495b-8026-b6988e48fe22',
    },
  ];
}
