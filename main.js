function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function prettyPrintChecklist(checklist) {
  Object.entries(checklist)
    .sort()
    .forEach(([species, codes]) => {
      console.log(`${species}: ${codes.sort()}`);
    });
}

async function main() {
  const checklistSoFar = JSON.parse(localStorage.getItem("checklist") ?? "{}");

  const recordElems = document.querySelectorAll(".detail_druhy tr");

  for (const recordElem of recordElems) {
    const skName = recordElem
      .querySelector("td:nth-child(2) b")
      .innerText.trim();
    const breedingCode = recordElem
      .querySelector("td:nth-child(3) b")
      .innerText.replace(/.*\((.*)\)/, "$1");
    if (checklistSoFar[skName] == undefined) {
      checklistSoFar[skName] = [];
    }
    if (!checklistSoFar[skName].includes(breedingCode)) {
      checklistSoFar[skName].push(breedingCode);
    }
  }

  console.log(`${Object.keys(checklistSoFar).length} species so far...`);

  const [currentPageNo, totalPages] = document
    .querySelector(".sf_admin_pagination")
    .parentElement.innerText.replace("\n", "")
    .replace(/.*nka ([0-9/]+).*/, "$1")
    .split("/");
  if (currentPageNo == totalPages) {
    prettyPrintChecklist(checklistSoFar);
    localStorage.removeItem("checklist");
  } else {
    localStorage.setItem("checklist", JSON.stringify(checklistSoFar));
    const nextPageButton = document.querySelector(
      "a img[src='/sfDoctrinePlugin/images/next.png']"
    );
    await sleep(5000);
    nextPageButton.parentElement.click();
  }
}

main();
