// src/app/pages/settings/settings.component.ts
import { Component, inject, signal, computed, TemplateRef, ViewChild } from '@angular/core';
import { NgbModal, NgbProgressbarModule } from '@ng-bootstrap/ng-bootstrap';
import { PantryService } from '../../core/services/pantry.service';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [NgbProgressbarModule],
  template: `
    <div>
      <h2 class="mb-4">⚙️ Ustawienia</h2>

      <!-- Karta statystyk -->
      <div class="card mb-4">
        <div class="card-header"><strong>Statystyki spiżarni</strong></div>
        <div class="card-body">
          <div class="row g-3 mb-3">
            <div class="col-6 col-md-3">
              <div class="card text-center border-success">
                <div class="card-body">
                  <h3 class="text-success">{{ pantry.totalCount() }}</h3>
                  <small>Wszystkich</small>
                </div>
              </div>
            </div>
            <div class="col-6 col-md-3">
              <div class="card text-center border-danger">
                <div class="card-body">
                  <h3 class="text-danger">{{ pantry.expiredCount() }}</h3>
                  <small>Przeterminowanych</small>
                </div>
              </div>
            </div>
            <div class="col-6 col-md-3">
              <div class="card text-center border-warning">
                <div class="card-body">
                  <h3 class="text-warning">{{ pantry.expiringSoonCount() }}</h3>
                  <small>Kończy się wkrótce</small>
                </div>
              </div>
            </div>
          </div>

          <h6 class="mt-3">Podział na kategorie:</h6>
          @for (entry of byCategory(); track entry[0]) {
            <div class="mb-2">
              <div class="d-flex justify-content-between">
                <small>{{ entry[0] }}</small>
                <small>{{ entry[1] }}</small>
              </div>
              <ngb-progressbar
                type="success"
                [value]="(entry[1] / pantry.totalCount()) * 100"
                height="8px" />
            </div>
          }
        </div>
      </div>

      <!-- Strefa niebezpieczna -->
      <div class="card border-danger">
        <div class="card-header text-danger"><strong>Strefa niebezpieczna</strong></div>
        <div class="card-body">
          <p class="text-muted">Usunięcie wszystkich produktów jest nieodwracalne.</p>
          <button class="btn btn-danger"
                  (click)="openConfirmModal(confirmModal)">
            🗑️ Wyczyść całą spiżarnię
          </button>
        </div>
      </div>
    </div>

    <!-- Template modalu - ng-bootstrap Modal -->
    <ng-template #confirmModal let-modal>
      <div class="modal-header">
        <h5 class="modal-title">Potwierdzenie</h5>
        <button type="button" class="btn-close" (click)="modal.dismiss()"></button>
      </div>
      <div class="modal-body">
        Czy na pewno usunąć
        <strong>wszystkie {{ pantry.totalCount() }} produkty</strong>?
        Tej operacji nie można cofnąć.
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary"
                (click)="modal.dismiss()">Anuluj</button>
        <button class="btn btn-danger"
                (click)="confirmClear(modal)">
          Usuń wszystko
        </button>
      </div>
    </ng-template>
  `,
})
export class SettingsComponent {
  pantry          = inject(PantryService);
  private modalSvc = inject(NgbModal);

  // computed - podział na kategorie jako tablica par [kategoria, liczba]
  byCategory = computed<[string, number][]>(() => {
    const map = new Map<string, number>();
    for (const p of this.pantry.products()) {
      map.set(p.category, (map.get(p.category) ?? 0) + 1);
    }
    return Array.from(map.entries());
  });

  openConfirmModal(content: TemplateRef<unknown>): void {
    this.modalSvc.open(content, { centered: true });
  }

  confirmClear(modal: { close: () => void }): void {
    this.pantry.clearAll();
    modal.close();
  }
}
