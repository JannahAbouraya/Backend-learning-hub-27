type itemID = number | string;
type itemCategory = "electronics" | "books" | "personal";
enum itemStatus {
  lost,
  found,
  returned,
}

//annotation
let x: number = 2;
let member: string = "Jannah";

//inference
let y = 2;
let country = "Egypt";

interface LostItem {
  id: itemID;
  name: string;
  category: itemCategory;
  status: itemStatus;
  description?: string;
  readonly reportedAt: Date;
}

let lostItems: LostItem[] = [
  {
    id: 1,
    name: "Bag",
    category: "personal",
    status: itemStatus.found,
    reportedAt: new Date("2026-12-01"),
  },
  {
    id: 2,
    name: "watch",
    category: "electronics",
    status: itemStatus.lost,
    reportedAt: new Date("2026-10-12"),
  },
];

function reportItem(
  id: itemID,
  name: string,
  category: itemCategory,
  status: itemStatus = itemStatus.found,
  description: string = "",
): LostItem {
  return { id, name, category, status, description, reportedAt: new Date() };
}

function findItem(items: LostItem[], id: itemID): LostItem | undefined {
  return items.find((item) => item.id === id);
}

let reportedItems: LostItem[] = [...lostItems];
let itemLocation: [buildingName: string, roomNum: number] = [
  "Science Building",
  200,
];

console.log(
  `Location of lost item: \n Building: ${itemLocation[0]}, ${itemLocation[1]}`,
);

function checkIDFormat(id: itemID) {
  if (typeof id === "string")
    console.log(`String ID: ${id.trim().toUpperCase()}`);
  else if (typeof id === "number") console.log(`Numeric ID: #${id}`);
}

type wrappedResponse<T> = { success: boolean; data: T };

function wrapInResponse<T>(
  data: T,
  success: boolean = true,
): wrappedResponse<T> {
  return { success, data };
}

const firstItem = lostItems[0];
if (firstItem) {
  const singleWrapped = wrapInResponse<LostItem>(firstItem, true);
}

const listWrapped = wrapInResponse<LostItem[]>(lostItems, true);

function updateItem(
  items: LostItem[],
  id: itemID,
  updates: Partial<Omit<LostItem, "id" | "reportedAt">>,
): LostItem | undefined {
  let target = findItem(items, id);

  if (!target) return;

  Object.assign(target, updates);
  return target;
}

const partialvar: Partial<LostItem> = { id: 3, name: "Ring" };

class rescueTeam {
  constructor(
    public readonly teamName: string,
    private reportedItems: LostItem[] = [],
  ) {
    this.teamName = teamName;
    this.reportedItems = reportedItems;
  }
  displayReportedItems() {
    console.log(
      `Team name: ${this.teamName}, Number of Reported Items: ${this.reportedItems.length}`,
    );

    this.reportedItems.forEach((item) =>
      console.log(`Item Name: ${item.name} \n Category: ${item.category}`),
    );
  }

  addLostItem(item: LostItem) {
    this.reportedItems.push(item);
  }
}
