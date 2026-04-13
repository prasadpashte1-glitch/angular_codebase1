import { ChangeDetectionStrategy, Component, OnInit, signal } from "@angular/core";
import { UntypedFormBuilder } from "@angular/forms";
import { Observable } from "rxjs";

import { PolicyType } from "@bitwarden/common/admin-console/enums";
import { Organization } from "@bitwarden/common/admin-console/models/domain/organization";
import { FeatureFlag } from "@bitwarden/common/enums/feature-flag.enum";
import { ConfigService } from "@bitwarden/common/platform/abstractions/config/config.service";
import { I18nService } from "@bitwarden/common/platform/abstractions/i18n.service";
import { SendType } from "@bitwarden/common/tools/send/types/send-type";

import { SharedModule } from "../../../../shared";
import { BasePolicyEditDefinition, BasePolicyEditComponent } from "../base-policy-edit.component";
import { PolicyCategory } from "../pipes/policy-category";

export class SendControlsPolicy extends BasePolicyEditDefinition {
  name = "sendControls";
  description = "sendControlsPolicyDesc";
  type = PolicyType.SendControls;
  category = PolicyCategory.DataControl;
  priority = 30;
  component = SendControlsPolicyComponent;

  override display$(organization: Organization, configService: ConfigService): Observable<boolean> {
    return configService.getFeatureFlag$(FeatureFlag.SendControls);
  }
}

@Component({
  selector: "send-controls-policy-edit",
  templateUrl: "send-controls.component.html",
  imports: [SharedModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SendControlsPolicyComponent extends BasePolicyEditComponent implements OnInit {
  readonly restrictSendTypeOptions = signal<{ label: string; value: SendType | null }[]>([]);

  readonly data = this.formBuilder.group({
    disableSend: false,
    disableHideEmail: false,
    restrictSendType: [null as SendType | null],
  });

  constructor(
    private readonly formBuilder: UntypedFormBuilder,
    private readonly i18nService: I18nService,
  ) {
    super();
  }

  async ngOnInit() {
    this.restrictSendTypeOptions.set([
      { label: this.i18nService.t("sendRestrictSendTypeNoRestriction"), value: null },
      { label: this.i18nService.t("sendRestrictSendTypeTextOnly"), value: SendType.Text },
      { label: this.i18nService.t("sendRestrictSendTypeFileOnly"), value: SendType.File },
    ]);
    super.ngOnInit();
  }
}
