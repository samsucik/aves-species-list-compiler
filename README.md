# Aves species list compiler

A Google Chrome extension which runs on search results pages in the [Aves Symphony database](http://aves.vtaky.sk/).

The extension automatically goes through all the result pages (in case there are more than one), compiling a list
of all the unique taxa (effectively bird species, but occasionally also genera, etc.) and, for each taxon, also
all the unique observation characteristics. The final species list is then printed out to the DevTools console for
further use.

Some use cases for the extension include compiling a list of all recorded species for a certain place, project,
period of time, etc.

## How to install and run

1. download the repository
2. in your Google Chrome browser, navigate to [chrome://extensions](chrome://extensions)
3. enable "Developer mode"
4. click "Load unpacked" and choose the directory which is the downloaded repository
5. visit any search results page (the URL should look like `http://aves.vtaky.sk/sk/zoology<something>hladaj=1`)
6. open the DevTools (press F12)
7. watch the extension automatically go through all the search results pages and, at the end, show the
   compiled species list
8. copy and manually tweak the list if, for example, you want to filter out non-species

## Usage recommendations

The extension can unnecessarily overload the Aves Symphony server. Do not overuse it or the server
may simply get tired and you and other users will see an internal error (500). Be a good citizen.
