export interface M23Chart {
  destroy: () => void;
  accessTranslation: string;
  draw: () => void;
  resize: () => void;
  updateLang: () => void;
  setData: (data: any) => void;
}
function destroy() {}
