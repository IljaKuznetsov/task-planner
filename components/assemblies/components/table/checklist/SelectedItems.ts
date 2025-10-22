export default class SelectedItems {
  private _items: {[key: number]: boolean} = {}
  private _itemsSelectedNum: number = 0

  public select(id: number): void {
    if (!this._items[id]) {
      this._items[id] = true;
      this._itemsSelectedNum++;
    }
  }

  public deselect(id: number): void {
    if (this._items[id]) {
      delete this._items[id];
      this._itemsSelectedNum--;
    }
  }
  public isSelected(id: number): boolean {
    return this._items[id] === true;
  }
  public get count(): number {
    return this._itemsSelectedNum;
  }
  public getSelectedItemsIds(): Array<number> {
    return Object.keys(this._items).map(value => Number(value));
  }
  public clear(): void {
    this._items = {};
    this._itemsSelectedNum = 0;
  }
}