# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,670、ページの関数の一番上の関数 1,599、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22848 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30656 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29685 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24234 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22592 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5186 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27543 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25662 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34165 | 205 | settings | 0520-settings.js |
| openPlot | 13480 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16398 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24879 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21678 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32414 | 193 | tools | 0480-tools-1.js |
| openWhole | 8915 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18992 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31394 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20671 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19758 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16621 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21470 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29285 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11247 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25971 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32168 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17186 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16143 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15897 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14182 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21144 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11409 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1649 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2640 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27777 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1523 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10670 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1656 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2146 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2381 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26144 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8049 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2605 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26272 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29558 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1653 | 46 | 2 | keepLine, releaseKept |
| histSel | 1631 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1658 | 7 | 2 | liveCell, liveCellOff |
| page | 1940 | 7 | 2 | setPage, settingsChanged |
| sugData | 12323 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36298 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1631 | 4 | 2 | closeNews, showNews |
| memory | 1633 | 4 | 2 | memAdd, memOp |
| fromBand | 1659 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 538 | 3 | 2 | ansAgain, ansBack |
| committing | 5163 | 3 | 2 | commit, commitWork |
| stopping | 5163 | 3 | 2 | commit, commitWork |
| skinTip | 36363 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1631 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1658 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1729 | 2 | 2 | autoFold, foldKeys |
| refitT | 713 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 794 | 1 | 2 | openSettings, saveSettings |
| livePending | 1657 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5163 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11782 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12323 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34985 | 1 | 2 | clearHistImport, importHistory |
| S | 762 | 79 | 1 | openSettings |
| NF | 833 | 45 | 1 | applyNumFmt |
| commaMode | 833 | 35 | 1 | applyNumFmt |
| engineReady | 3203 | 11 | 1 | startEngine |
| ansNos | 1540 | 8 | 1 | setAnsNos |
| PRO | 1090 | 6 | 1 | proChanged |
| keysFolded | 2190 | 6 | 1 | foldKeys |
| dualKeys | 2146 | 5 | 1 | applyDualKeys |
| histTouching | 1672 | 4 | 1 | histTouchEnd |
| rpnKeys | 2099 | 4 | 1 | buildKeypad |
| digitsSeen | 26987 | 4 | 1 | digitsMark |
| histReveal | 1662 | 3 | 1 | revealHistLine |
| pinch | 1789 | 3 | 1 | bindPinch |
| engineName | 34498 | 3 | 1 | startEngine |
| toastTimer | 345 | 2 | 1 | toast |
| ansFromPage | 548 | 2 | 1 | setAnsFromPage |
| liveRes | 1657 | 2 | 1 | showPreview |
| progEl | 2318 | 2 | 1 | progBand |
| previewTimer | 3203 | 2 | 1 | exprChanged |
| busyTimer | 5163 | 2 | 1 | commitWork |
| flashTimer | 5457 | 2 | 1 | flashRecorded |
| heldTimer | 360 | 1 | 1 | heldNote |
| fitScales | 713 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 330 | 1 | — | 0020-helpers.js |
| trf | 333 | 1 | — | 0020-helpers.js |
| debounce | 338 | 1 | — | 0020-helpers.js |
| vibrate | 339 | 1 | — | 0020-helpers.js |
| own | 343 | 1 | — | 0020-helpers.js |
| toast | 348 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 361 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 366 | 4 | — | 0020-helpers.js |
| copyText | 372 | 4 | — | 0020-helpers.js |
| openUrl | 376 | 4 | — | 0020-helpers.js |
| manualLang | 390 | 1 | — | 0020-helpers.js |
| manualUrl | 391 | 1 | — | 0020-helpers.js |
| manualPdf | 392 | 1 | — | 0020-helpers.js |
| loadManual | 393 | 11 | — | 0020-helpers.js |
| openManualWeb | 405 | 4 | — | 0020-helpers.js |
| openManual | 410 | 13 | — | 0020-helpers.js |
| renderManual | 423 | 32 | — | 0020-helpers.js |
| manualGo | 455 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 554 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 691 | 1 | — | 0040-settings.js |
| clampText | 692 | 1 | — | 0040-settings.js |
| textFactor | 693 | 1 | — | 0040-settings.js |
| textScale | 694 | 1 | — | 0040-settings.js |
| histScale | 695 | 1 | — | 0040-settings.js |
| wrapMode | 703 | 1 | — | 0040-settings.js |
| wrapChars | 704 | 1 | — | 0040-settings.js |
| applyWrap | 705 | 5 | — | 0040-settings.js |
| applyTextSize | 714 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 730 | 5 | refitT | 0040-settings.js |
| setTextFactor | 737 | 8 | — | 0040-settings.js |
| saveSettings | 795 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 815 | 4 | — | 0050-number-format.js |
| localeFormat | 822 | 11 | — | 0050-number-format.js |
| groupLike | 840 | 14 | — | 0050-number-format.js |
| applyNumFmt | 855 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 885 | 13 | — | 0050-number-format.js |
| isDigit | 898 | 1 | — | 0050-number-format.js |
| ungroupDots | 904 | 4 | — | 0050-number-format.js |
| toInternal | 908 | 10 | — | 0050-number-format.js |
| toDisplay | 919 | 8 | — | 0050-number-format.js |
| mathSource | 943 | 13 | — | 0050-number-format.js |
| commaMath | 957 | 17 | — | 0050-number-format.js |
| decSign | 975 | 1 | — | 0050-number-format.js |
| digitSpaces | 987 | 22 | — | 0050-number-format.js |
| groupedRun | 1012 | 11 | — | 0050-number-format.js |
| inverseProblem | 1026 | 7 | — | 0050-number-format.js |
| treeProblem | 1035 | 10 | — | 0050-number-format.js |
| formatProblem | 1045 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1091 | 8 | — | 0060-pro.js |
| proOffered | 1099 | 1 | — | 0060-pro.js |
| hasPro | 1100 | 1 | — | 0060-pro.js |
| proGate | 1171 | 6 | — | 0060-pro.js |
| maxPrecision | 1177 | 1 | — | 0060-pro.js |
| try3dLeft | 1187 | 4 | — | 0060-pro.js |
| can3d | 1191 | 1 | — | 0060-pro.js |
| may3d | 1193 | 1 | — | 0060-pro.js |
| open3dOk | 1195 | 6 | — | 0060-pro.js |
| startTry3d | 1201 | 6 | — | 0060-pro.js |
| endTry3d | 1208 | 7 | — | 0060-pro.js |
| showTry3d | 1215 | 1 | — | 0060-pro.js |
| trycadLeft | 1220 | 1 | — | 0060-pro.js |
| trycadMark | 1224 | 1 | — | 0060-pro.js |
| trycadWasOn | 1225 | 1 | — | 0060-pro.js |
| cadOk | 1226 | 12 | — | 0060-pro.js |
| endTrycad | 1238 | 6 | — | 0060-pro.js |
| left3d | 1246 | 6 | — | 0060-pro.js |
| reviewApi | 1276 | 4 | — | 0060-pro.js |
| reviewRec | 1280 | 1 | — | 0060-pro.js |
| installTime | 1288 | 6 | — | 0060-pro.js |
| reviewWhy | 1295 | 22 | — | 0060-pro.js |
| reviewMoment | 1318 | 6 | — | 0060-pro.js |
| askReview | 1324 | 6 | — | 0060-pro.js |
| reviewNote | 1330 | 1 | — | 0060-pro.js |
| noteUse | 1336 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1341 | 9 | — | 0060-pro.js |
| reviewDone | 1351 | 7 | — | 0060-pro.js |
| decimalsOnly | 1365 | 1 | — | 0060-pro.js |
| optsFor | 1366 | 4 | — | 0060-pro.js |
| addNotes | 1373 | 4 | — | 0060-pro.js |
| exactBeside | 1380 | 4 | — | 0060-pro.js |
| plainerForms | 1384 | 16 | — | 0060-pro.js |
| engineOpts | 1400 | 7 | — | 0060-pro.js |
| timeLimit | 1430 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1448 | 14 | — | 0070-history.js |
| histLineCheck | 1488 | 16 | — | 0070-history.js |
| validAnsNo | 1504 | 1 | — | 0070-history.js |
| histNoOf | 1522 | 1 | — | 0070-history.js |
| numberLines | 1525 | 6 | histNo | 0070-history.js |
| ansSkip | 1539 | 1 | — | 0070-history.js |
| setAnsNos | 1548 | 4 | ansNos | 0070-history.js |
| ansOf | 1554 | 13 | — | 0070-history.js |
| ansFollowHistory | 1569 | 12 | — | 0070-history.js |
| ansNowIndex | 1582 | 6 | — | 0070-history.js |
| toAsk | 1603 | 1 | — | 0070-history.js |
| askUses | 1604 | 16 | — | 0070-history.js |
| saveHistoryNow | 1621 | 1 | — | 0070-history.js |
| trimHistory | 1624 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1683 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1689 | 1 | — | 0080-elements-1.js |
| histUser | 1690 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1691 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1717 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1732 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1743 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1765 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1771 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1790 | 1 | — | 0080-elements-1.js |
| pinchApply | 1793 | 9 | — | 0080-elements-1.js |
| freezeLong | 1806 | 9 | — | 0080-elements-1.js |
| thawLong | 1815 | 1 | — | 0080-elements-1.js |
| bindPinch | 1816 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1926 | 1 | — | 0080-elements-1.js |
| makeKey | 1965 | 44 | — | 0080-elements-1.js |
| bindPress | 2012 | 26 | — | 0080-elements-1.js |
| openVarPop | 2041 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2055 | 1 | — | 0080-elements-1.js |
| symPage | 2059 | 23 | — | 0080-elements-1.js |
| symFields | 2083 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2100 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2148 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2171 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2172 | 12 | — | 0080-elements-1.js |
| foldKeys | 2191 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2207 | 35 | — | 0080-elements-1.js |
| setPage | 2242 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2255 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2268 | 9 | — | 0080-elements-1.js |
| progOn | 2288 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2289 | 4 | — | 0080-elements-1.js |
| progType | 2294 | 7 | — | 0080-elements-1.js |
| progInt | 2302 | 5 | — | 0080-elements-1.js |
| progParts | 2307 | 11 | — | 0080-elements-1.js |
| progBand | 2319 | 10 | progEl | 0080-elements-1.js |
| progSave | 2329 | 1 | — | 0080-elements-1.js |
| rpnClean | 2345 | 9 | — | 0080-elements-1.js |
| rpnItem | 2355 | 8 | — | 0080-elements-1.js |
| rpnLine | 2364 | 1 | — | 0080-elements-1.js |
| rpnFill | 2366 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2373 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2380 | 1 | — | 0080-elements-1.js |
| rpnSave | 2382 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2383 | 1 | — | 0080-elements-1.js |
| rpnKey | 2387 | 7 | — | 0080-elements-1.js |
| rpnArg | 2397 | 14 | — | 0080-elements-1.js |
| rpnWork | 2414 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2424 | 1 | — | 0080-elements-1.js |
| rpnTake | 2425 | 15 | — | 0080-elements-1.js |
| rpnOp | 2440 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2465 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2476 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2487 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2493 | 7 | — | 0080-elements-1.js |
| rpnShown | 2504 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2517 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2548 | 6 | — | 0080-elements-1.js |
| progRefresh | 2555 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2560 | 37 | — | 0080-elements-1.js |
| offerUndo | 2606 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2611 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2629 | 8 | — | 0080-elements-1.js |
| tgt | 2641 | 1 | — | 0080-elements-1.js |
| targetChanged | 2642 | 1 | — | 0080-elements-1.js |
| boxSelected | 2644 | 1 | — | 0080-elements-1.js |
| insert | 2645 | 32 | — | 0080-elements-1.js |
| naturalKey | 2682 | 17 | — | 0080-elements-1.js |
| naturalMove | 2701 | 11 | — | 0080-elements-1.js |
| mlOn | 2719 | 1 | — | 0080-elements-1.js |
| mlSetup | 2730 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2759 | 1 | — | 0080-elements-1.js |
| mlFromField | 2762 | 12 | — | 0080-elements-1.js |
| mlChanged | 2775 | 12 | — | 0080-elements-1.js |
| mlWords | 2788 | 5 | — | 0080-elements-1.js |
| mlTeX | 2798 | 15 | — | 0080-elements-1.js |
| mlInsert | 2814 | 11 | — | 0080-elements-1.js |
| mlAction | 2826 | 9 | — | 0080-elements-1.js |
| action | 2835 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2925 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3043 | 14 | — | 0080-elements-1.js |
| autosize | 3057 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3079 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3086 | 15 | — | 0080-elements-1.js |
| revealX | 3101 | 15 | — | 0080-elements-1.js |
| focusExpr | 3116 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3134 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3167 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3183 | 10 | — | 0090-elements-2.js |
| normalizeField | 3193 | 7 | — | 0090-elements-2.js |
| noteField | 3210 | 9 | — | 0090-elements-2.js |
| stepField | 3219 | 13 | — | 0090-elements-2.js |
| syncTyping | 3234 | 1 | — | 0090-elements-2.js |
| exprChanged | 3235 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3256 | 1 | — | 0090-elements-2.js |
| updateMathView | 3260 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3290 | 8 | — | 0090-elements-2.js |
| mathMarks | 3301 | 9 | — | 0090-elements-2.js |
| naturalSource | 3313 | 8 | — | 0090-elements-2.js |
| revealAt | 3321 | 10 | — | 0090-elements-2.js |
| revealIn | 3332 | 5 | — | 0090-elements-2.js |
| inputNotes | 3372 | 82 | — | 0090-elements-2.js |
| withNotes | 3455 | 10 | — | 0090-elements-2.js |
| previewFor | 3467 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3494 | 9 | — | 0090-elements-2.js |
| previewRefs | 3506 | 9 | — | 0090-elements-2.js |
| runPreview | 3515 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3551 | 16 | — | 0090-elements-2.js |
| shownText | 3568 | 6 | — | 0090-elements-2.js |
| displayResult | 3574 | 6 | — | 0090-elements-2.js |
| copyResultText | 3582 | 5 | — | 0090-elements-2.js |
| latexOf | 3590 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3624 | 20 | — | 0090-elements-2.js |
| ungroupText | 3646 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3652 | 4 | — | 0090-elements-2.js |
| resultText | 3656 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3667 | 40 | — | 0090-elements-2.js |
| supText | 3720 | 1 | — | 0090-elements-2.js |
| topApprox | 3722 | 13 | — | 0090-elements-2.js |
| resultLines | 3736 | 7 | — | 0090-elements-2.js |
| hasUnits | 3744 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3750 | 7 | — | 0090-elements-2.js |
| numberNodes | 3760 | 41 | — | 0090-elements-2.js |
| plainInto | 3802 | 14 | — | 0090-elements-2.js |
| groupText | 3822 | 14 | — | 0090-elements-2.js |
| mathWords | 3840 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3904 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3935 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3972 | 7 | — | 0090-elements-2.js |
| showResult | 3979 | 20 | — | 0090-elements-2.js |
| showReply | 3999 | 1 | — | 0090-elements-2.js |
| fitLines | 4002 | 27 | — | 0090-elements-2.js |
| isMathWord | 4032 | 1 | — | 0090-elements-2.js |
| mathResult | 4035 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4176 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4177 | 6 | — | 0090-elements-2.js |
| endsOpen | 4184 | 1 | — | 0090-elements-2.js |
| localMessage | 4185 | 13 | — | 0090-elements-2.js |
| sayable | 4206 | 1 | — | 0090-elements-2.js |
| POLE | 4207 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4208 | 1 | — | 0090-elements-2.js |
| typedCall | 4210 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4221 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4234 | 1 | — | 0100-giac-1.js |
| casKind | 4235 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4254 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4266 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4276 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4286 | 10 | — | 0100-giac-1.js |
| casHint | 4297 | 13 | — | 0100-giac-1.js |
| casLoad | 4313 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4317 | 9 | — | 0100-giac-1.js |
| casFailText | 4328 | 1 | — | 0100-giac-1.js |
| casPlain | 4335 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4336 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4341 | 6 | — | 0100-giac-1.js |
| casSame | 4349 | 5 | — | 0100-giac-1.js |
| casNum | 4370 | 6 | — | 0100-giac-1.js |
| casClose | 4378 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4383 | 1 | — | 0100-giac-1.js |
| listOf | 4384 | 1 | — | 0100-giac-1.js |
| casCheck | 4385 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4493 | 5 | — | 0100-giac-1.js |
| casDefinite | 4503 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4555 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4587 | 23 | — | 0100-giac-1.js |
| topSplit | 4611 | 9 | — | 0100-giac-1.js |
| casAngled | 4626 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4632 | 12 | — | 0100-giac-1.js |
| casTry | 4644 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4779 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4798 | 68 | — | 0100-giac-1.js |
| topArgs | 4867 | 10 | — | 0100-giac-1.js |
| orderNote | 4881 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4884 | 1 | — | 0100-giac-1.js |
| engineForm | 4885 | 1 | — | 0100-giac-1.js |
| engineFormOld | 4886 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4887 | 44 | — | 0100-giac-1.js |
| exactAgain | 4942 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4953 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4990 | 15 | — | 0100-giac-1.js |
| quantityName | 5005 | 1 | — | 0100-giac-1.js |
| dimText | 5007 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5019 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5024 | 25 | — | 0100-giac-1.js |
| showPreview | 5057 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5069 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5070 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5071 | 36 | — | 0100-giac-1.js |
| inchHint | 5110 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5121 | 1 | — | 0100-giac-1.js |
| symbolNote | 5124 | 20 | — | 0100-giac-1.js |
| inchNote | 5144 | 11 | — | 0100-giac-1.js |
| cutMessage | 5156 | 6 | — | 0100-giac-1.js |
| commit | 5174 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5186 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5451 | 1 | — | 0100-giac-1.js |
| keptStale | 5452 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5454 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5458 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5465 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5509 | 19 | — | 0100-giac-1.js |
| releaseKept | 5530 | 31 | kept | 0100-giac-1.js |
| keptCut | 5567 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5615 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5639 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5649 | 16 | — | 0100-giac-1.js |
| definitionMade | 5665 | 28 | — | 0100-giac-1.js |
| setInput | 5693 | 8 | — | 0100-giac-1.js |
| hasAns | 5707 | 1 | — | 0110-giac-2.js |
| ansResolved | 5708 | 13 | — | 0110-giac-2.js |
| ansAgain | 5726 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5750 | 7 | — | 0110-giac-2.js |
| announce | 5781 | 7 | — | 0110-giac-2.js |
| formBoxes | 5814 | 1 | — | 0110-giac-2.js |
| cfRow | 5816 | 1 | — | 0110-giac-2.js |
| cfCol | 5817 | 1 | — | 0110-giac-2.js |
| cfOp | 5818 | 1 | — | 0110-giac-2.js |
| cfBig | 5819 | 1 | — | 0110-giac-2.js |
| cfT | 5820 | 1 | — | 0110-giac-2.js |
| cfLbl | 5821 | 1 | — | 0110-giac-2.js |
| textWidth | 5921 | 1 | — | 0110-giac-2.js |
| cfTeX | 5923 | 1 | — | 0110-giac-2.js |
| renderTeX | 5924 | 4 | — | 0110-giac-2.js |
| scanBox | 5932 | 11 | — | 0110-giac-2.js |
| boxText | 5944 | 5 | — | 0110-giac-2.js |
| isName | 5949 | 1 | — | 0110-giac-2.js |
| asUnknown | 5952 | 5 | — | 0110-giac-2.js |
| formUnknown | 5960 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5962 | 9 | — | 0110-giac-2.js |
| formVar | 5972 | 5 | — | 0110-giac-2.js |
| formValue | 5977 | 10 | — | 0110-giac-2.js |
| eqNames | 5988 | 4 | — | 0110-giac-2.js |
| countEq | 5992 | 1 | — | 0110-giac-2.js |
| formProblems | 5994 | 36 | — | 0110-giac-2.js |
| formMissing | 6031 | 9 | — | 0110-giac-2.js |
| openForm | 6041 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6164 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6226 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6250 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6300 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6304 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6339 | 7 | — | 0110-giac-2.js |
| showCellPos | 6346 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6351 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6379 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6389 | 1 | — | 0110-giac-2.js |
| buildEquations | 6390 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6424 | 2 | — | 0110-giac-2.js |
| removeEquation | 6426 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6437 | 6 | — | 0110-giac-2.js |
| eqSide | 6444 | 5 | — | 0110-giac-2.js |
| solveExpr | 6449 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6463 | 4 | — | 0110-giac-2.js |
| closeForm | 6467 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6479 | 4 | — | 0110-giac-2.js |
| focusBox | 6486 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6495 | 11 | — | 0110-giac-2.js |
| formEnter | 6509 | 17 | — | 0110-giac-2.js |
| formChanged | 6526 | 67 | — | 0110-giac-2.js |
| revealResult | 6597 | 14 | — | 0110-giac-2.js |
| formInsert | 6612 | 17 | — | 0110-giac-2.js |
| formCalculate | 6629 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6662 | 8 | — | 0110-giac-2.js |
| formRestore | 6670 | 8 | — | 0110-giac-2.js |
| formRemember | 6679 | 19 | — | 0110-giac-2.js |
| keepDraft | 6701 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6706 | 5 | — | 0110-giac-2.js |
| formStep | 6712 | 14 | — | 0110-giac-2.js |
| formClear | 6726 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6737 | 23 | — | 0110-giac-2.js |
| matrixCells | 6761 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6771 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6784 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6801 | 11 | — | 0110-giac-2.js |
| pasteValue | 6814 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6822 | 10 | — | 0110-giac-2.js |
| pastedValues | 6833 | 12 | — | 0110-giac-2.js |
| pasteText | 6847 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6853 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6920 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6929 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6958 | 27 | — | 0110-giac-2.js |
| parseBlock | 6985 | 17 | — | 0110-giac-2.js |
| formPaste | 7002 | 42 | — | 0110-giac-2.js |
| splitTop | 7046 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7057 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7100 | 8 | — | 0110-giac-2.js |
| hasX | 7114 | 1 | — | 0110-giac-2.js |
| r6 | 7115 | 1 | — | 0110-giac-2.js |
| eqVars | 7116 | 4 | — | 0110-giac-2.js |
| formGraphable | 7120 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7140 | 11 | — | 0110-giac-2.js |
| around | 7151 | 1 | — | 0110-giac-2.js |
| pairText | 7152 | 1 | — | 0110-giac-2.js |
| formGraph | 7153 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7237 | 11 | — | 0120-giac-3.js |
| plotSystem | 7249 | 15 | — | 0120-giac-3.js |
| matrixRows | 7275 | 15 | — | 0120-giac-3.js |
| graphRoute | 7290 | 32 | — | 0120-giac-3.js |
| graphOf | 7322 | 23 | — | 0120-giac-3.js |
| graphLabel | 7346 | 2 | — | 0120-giac-3.js |
| plottable | 7353 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7362 | 1 | — | 0120-giac-3.js |
| beforeClose | 7364 | 4 | — | 0120-giac-3.js |
| selectBox | 7370 | 17 | — | 0120-giac-3.js |
| firstPart | 7389 | 5 | — | 0120-giac-3.js |
| referenceParts | 7407 | 1 | — | 0120-giac-3.js |
| referenceText | 7408 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7409 | 1 | — | 0120-giac-3.js |
| lineRefs | 7411 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7412 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7434 | 16 | — | 0120-giac-3.js |
| rowValue | 7480 | 7 | — | 0120-giac-3.js |
| insertText | 7490 | 7 | — | 0120-giac-3.js |
| wrapValue | 7497 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7511 | 7 | — | 0120-giac-3.js |
| roundHowText | 7519 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7525 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7550 | 4 | — | 0120-giac-3.js |
| halfUlp | 7555 | 6 | — | 0120-giac-3.js |
| keptValue | 7568 | 7 | — | 0120-giac-3.js |
| applyUnc | 7577 | 10 | — | 0120-giac-3.js |
| settlePM | 7591 | 1 | — | 0120-giac-3.js |
| settleUnc | 7596 | 21 | — | 0120-giac-3.js |
| pmRight | 7635 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7636 | 1 | — | 0120-giac-3.js |
| lossKind | 7637 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7652 | 1 | — | 0120-giac-3.js |
| lossFound | 7655 | 17 | — | 0120-giac-3.js |
| settleLoss | 7674 | 31 | — | 0120-giac-3.js |
| lossPreview | 7707 | 6 | — | 0120-giac-3.js |
| decParts | 7715 | 6 | — | 0120-giac-3.js |
| sigDigits | 7722 | 1 | — | 0120-giac-3.js |
| roundSig | 7724 | 12 | — | 0120-giac-3.js |
| decAgree | 7737 | 7 | — | 0120-giac-3.js |
| curPrecision | 7745 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7749 | 1 | — | 0120-giac-3.js |
| ansBack | 7765 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7783 | 1 | — | 0120-giac-3.js |
| bigGet | 7789 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7792 | 1 | — | 0120-giac-3.js |
| bigTried | 7793 | 1 | — | 0120-giac-3.js |
| hpGet | 7794 | 1 | — | 0120-giac-3.js |
| selUnc | 7798 | 5 | — | 0120-giac-3.js |
| lineUsable | 7804 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7806 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7810 | 5 | — | 0120-giac-3.js |
| refApprox | 7816 | 12 | — | 0120-giac-3.js |
| refineRefs | 7832 | 31 | — | 0120-giac-3.js |
| askExact | 7869 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7876 | 10 | — | 0120-giac-3.js |
| knowSure | 7888 | 17 | — | 0120-giac-3.js |
| sureRefs | 7906 | 1 | — | 0120-giac-3.js |
| lineAgain | 7912 | 1 | — | 0120-giac-3.js |
| bigExact | 7913 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7955 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7967 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7973 | 4 | — | 0120-giac-3.js |
| insertResult | 7978 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8016 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8025 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8027 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8033 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8034 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8042 | 1 | — | 0120-giac-3.js |
| renderHistory | 8050 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8089 | 4 | — | 0120-giac-3.js |
| drawOlder | 8093 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8108 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8112 | 12 | — | 0120-giac-3.js |
| historyItem | 8125 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8188 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8214 | 16 | — | 0120-giac-3.js |
| oneItems | 8236 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8237 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8238 | 11 | — | 0120-giac-3.js |
| oneLines | 8249 | 14 | — | 0120-giac-3.js |
| edgeFade | 8265 | 6 | — | 0120-giac-3.js |
| fadeSel | 8275 | 1 | — | 0120-giac-3.js |
| fadesIn | 8276 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8289 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8298 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8324 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8375 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8376 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8384 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8418 | 92 | — | 0120-giac-3.js |
| functionOfX | 8513 | 8 | — | 0120-giac-3.js |
| outerParens | 8522 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8541 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8600 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8610 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8620 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8633 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8637 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8649 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8662 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8665 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8685 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8691 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8692 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8699 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8728 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8729 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8733 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8753 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8868 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8915 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9104 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9169 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9201 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9222 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10334 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10346 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10369 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10372 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10378 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10379 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10396 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10400 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10401 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10413 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10424 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10486 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10525 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10654 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10696 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10703 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10704 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10717 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10718 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10719 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10725 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10751 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10759 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10825 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10867 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10876 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10885 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10894 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10904 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10918 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10934 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10939 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10951 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10952 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10954 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10957 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10964 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10976 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10977 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10979 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10988 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 11003 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11014 | 1 | — | 0150-a-line-of-the.js |
| withAns | 11015 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11032 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11048 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11063 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11077 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11078 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11080 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11127 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11145 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11153 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11174 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11175 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11186 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11199 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11233 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11247 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11401 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11410 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11428 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11437 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11458 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11464 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11485 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11491 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11501 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11516 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11548 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11553 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11592 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11621 | 17 | — | 0150-a-line-of-the.js |
| panel | 11640 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11685 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11754 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11762 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11783 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11788 | 14 | — | 0160-examples.js |
| runStarter | 11802 | 6 | nextOpts | 0160-examples.js |
| useExample | 11952 | 5 | — | 0160-examples.js |
| openExamples | 11957 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11991 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12026 | 7 | — | 0170-catalogs.js |
| catName | 12070 | 1 | — | 0170-catalogs.js |
| openCatalog | 12189 | 73 | — | 0170-catalogs.js |
| catalogRow | 12262 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12296 | 11 | — | 0170-catalogs.js |
| useItem | 12307 | 5 | — | 0170-catalogs.js |
| unitText | 12349 | 5 | — | 0170-catalogs.js |
| loadSugData | 12354 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12361 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12389 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12405 | 15 | — | 0170-catalogs.js |
| unitsIn | 12422 | 14 | — | 0170-catalogs.js |
| unitNote | 12436 | 1 | — | 0170-catalogs.js |
| conversionChips | 12452 | 13 | — | 0170-catalogs.js |
| nameChips | 12467 | 40 | — | 0170-catalogs.js |
| unitCategory | 12508 | 4 | — | 0170-catalogs.js |
| showSuggest | 12512 | 11 | — | 0170-catalogs.js |
| applySuggest | 12524 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12545 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12587 | 62 | — | 0170-catalogs.js |
| argContext | 12654 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12672 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12708 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12736 | 1 | — | 0180-plot.js |
| topParts | 12738 | 12 | — | 0180-plot.js |
| topEquals | 12751 | 9 | — | 0180-plot.js |
| lineItems | 12763 | 28 | — | 0180-plot.js |
| equal2dKey | 12795 | 1 | — | 0180-plot.js |
| equal2dFor | 12796 | 9 | — | 0180-plot.js |
| plotItems | 12805 | 7 | — | 0180-plot.js |
| itemDefines | 12815 | 1 | — | 0180-plot.js |
| boxKind | 12829 | 1 | — | 0180-plot.js |
| tRange | 12831 | 1 | — | 0180-plot.js |
| sampleCurve | 12833 | 27 | — | 0180-plot.js |
| marchCells | 12862 | 48 | — | 0180-plot.js |
| gridAxis | 12910 | 1 | — | 0180-plot.js |
| computeImplicit | 12912 | 50 | — | 0180-plot.js |
| implicitWindow | 12963 | 8 | — | 0180-plot.js |
| shownExpr | 12974 | 1 | — | 0180-plot.js |
| setItems | 12975 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13016 | 1 | — | 0190-sliders.js |
| sliderLetters | 13018 | 13 | — | 0190-sliders.js |
| withSliders | 13032 | 4 | — | 0190-sliders.js |
| sliderOf | 13039 | 9 | — | 0190-sliders.js |
| sliderSet | 13048 | 5 | — | 0190-sliders.js |
| sliderValues | 13053 | 5 | — | 0190-sliders.js |
| sliderShown | 13058 | 1 | — | 0190-sliders.js |
| sliderBox | 13061 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13187 | 22 | — | 0190-sliders.js |
| sliderGif | 13211 | 39 | — | 0190-sliders.js |
| frameWithBand | 13251 | 12 | — | 0190-sliders.js |
| closedCurve | 13265 | 6 | — | 0190-sliders.js |
| selfCrossings | 13277 | 35 | — | 0190-sliders.js |
| crossesItself | 13312 | 38 | — | 0190-sliders.js |
| overlapShare | 13353 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13389 | 1 | — | 0190-sliders.js |
| curveValue | 13390 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13406 | 23 | — | 0190-sliders.js |
| computeCurves | 13429 | 12 | — | 0190-sliders.js |
| curvesBox | 13442 | 8 | — | 0190-sliders.js |
| drawCurves | 13450 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13470 | 10 | — | 0190-sliders.js |
| openPlot | 13480 | 204 | — | 0190-sliders.js |
| openPlotWith | 13692 | 30 | — | 0190-sliders.js |
| askEngine | 13728 | 4 | — | 0190-sliders.js |
| numValue | 13736 | 5 | — | 0190-sliders.js |
| exactText | 13742 | 4 | — | 0190-sliders.js |
| withoutC | 13749 | 8 | — | 0190-sliders.js |
| applyPending | 13758 | 45 | — | 0190-sliders.js |
| compute | 13803 | 98 | — | 0190-sliders.js |
| autoView | 13901 | 50 | — | 0190-sliders.js |
| ctlRoom | 13952 | 4 | — | 0190-sliders.js |
| withoutRoom | 13957 | 5 | — | 0190-sliders.js |
| gifRoom | 13963 | 5 | — | 0190-sliders.js |
| niceStep | 13968 | 6 | — | 0190-sliders.js |
| engineNum | 13975 | 3 | — | 0190-sliders.js |
| fmt | 13979 | 7 | — | 0190-sliders.js |
| gridValues | 13988 | 8 | — | 0190-sliders.js |
| viewOk | 13997 | 4 | — | 0190-sliders.js |
| draw | 14001 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14112 | 27 | — | 0190-sliders.js |
| shortValue | 14141 | 10 | — | 0190-sliders.js |
| zoom | 14151 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14182 | 134 | — | 0190-sliders.js |
| showPoint | 14316 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14342 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14390 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14391 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14396 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14412 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14416 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14417 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14432 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14461 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14471 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14492 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14544 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14548 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14549 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14551 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14555 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14566 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14577 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14588 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14613 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14628 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14649 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14656 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14663 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14682 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14700 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14702 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14715 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14742 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14744 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14749 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14762 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14770 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14772 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14791 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14814 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14820 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14828 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14847 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14878 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14890 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14903 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14905 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14910 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14916 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14917 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14919 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14920 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14927 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14945 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14972 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15040 | 62 | — | 0230-area.js |
| syncAreaBox | 15103 | 8 | — | 0230-area.js |
| setAreaOpen | 15113 | 11 | — | 0230-area.js |
| revToggled | 15126 | 11 | — | 0230-area.js |
| revFailed | 15145 | 6 | — | 0230-area.js |
| revLit | 15151 | 1 | — | 0230-area.js |
| revTo3d | 15152 | 25 | — | 0230-area.js |
| revHint | 15179 | 13 | — | 0230-area.js |
| revReady | 15194 | 7 | — | 0230-area.js |
| buildShapes | 15205 | 27 | — | 0230-area.js |
| buildShapes2d | 15232 | 1 | — | 0230-area.js |
| drawShape2d | 15235 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15246 | 23 | — | 0230-area.js |
| areaG | 15269 | 1 | — | 0230-area.js |
| areaTyped | 15273 | 1 | — | 0230-area.js |
| areaPairChanged | 15274 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15346 | 16 | — | 0230-area.js |
| findCrossings | 15366 | 34 | — | 0230-area.js |
| crossingsOver | 15403 | 12 | — | 0230-area.js |
| niceNumber | 15417 | 14 | — | 0230-area.js |
| short | 15431 | 1 | — | 0230-area.js |
| numberPart | 15433 | 4 | — | 0230-area.js |
| splitRoots | 15438 | 8 | — | 0230-area.js |
| computeArea | 15449 | 11 | — | 0230-area.js |
| areaKey | 15461 | 4 | — | 0230-area.js |
| showAreaMode | 15465 | 7 | — | 0230-area.js |
| setAreaMode | 15472 | 11 | — | 0230-area.js |
| revealArea | 15484 | 9 | — | 0230-area.js |
| computeAreaOnly | 15494 | 75 | — | 0230-area.js |
| seriesY | 15571 | 11 | — | 0230-area.js |
| drawArea | 15582 | 88 | — | 0230-area.js |
| fmtK | 15671 | 5 | — | 0230-area.js |
| revState | 15677 | 4 | — | 0230-area.js |
| revUndoable | 15681 | 12 | — | 0230-area.js |
| revRestore | 15693 | 7 | — | 0230-area.js |
| revOpen | 15701 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15720 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15721 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15723 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15728 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15740 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15743 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15757 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15791 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15798 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15806 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15826 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15836 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15840 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15895 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15897 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16035 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16062 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16143 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16287 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16319 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16332 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16348 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16349 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16351 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16363 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16376 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16383 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16387 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16398 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16604 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16621 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16787 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16805 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16808 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16832 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16852 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16859 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16884 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16897 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16963 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17077 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17112 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17125 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17155 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17177 | 1 | — | 0260-volume.js |
| shapeTo3d | 17179 | 7 | — | 0260-volume.js |
| buildVolume3d | 17186 | 143 | — | 0260-volume.js |
| volumeAuto | 17331 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17343 | 6 | — | 0260-volume.js |
| drawSphere | 17351 | 25 | — | 0260-volume.js |
| clearVolume | 17377 | 8 | — | 0260-volume.js |
| setVolumeShade | 17387 | 15 | — | 0260-volume.js |
| solidNow | 17410 | 7 | — | 0260-volume.js |
| showSolidValues | 17417 | 17 | — | 0260-volume.js |
| solidRefresh | 17435 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17440 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17447 | 30 | — | 0260-volume.js |
| volumeSetup | 17478 | 10 | — | 0260-volume.js |
| realRegion | 17498 | 10 | — | 0260-volume.js |
| findRealRegion | 17508 | 58 | — | 0260-volume.js |
| signChanges | 17567 | 9 | — | 0260-volume.js |
| polar | 17576 | 1 | — | 0260-volume.js |
| regionExpr | 17579 | 6 | — | 0260-volume.js |
| regionNumeric | 17587 | 10 | — | 0260-volume.js |
| regionDigits | 17598 | 1 | — | 0260-volume.js |
| regionExact | 17604 | 1 | — | 0260-volume.js |
| regionIntegral | 17607 | 9 | — | 0260-volume.js |
| aboutValue | 17617 | 1 | — | 0260-volume.js |
| computeVolume | 17620 | 32 | — | 0260-volume.js |
| encOffer | 17655 | 9 | — | 0260-volume.js |
| computeSurface | 17666 | 64 | — | 0260-volume.js |
| encD | 17753 | 1 | — | 0260-volume.js |
| encGrid | 17755 | 5 | — | 0260-volume.js |
| encParts | 17761 | 22 | — | 0260-volume.js |
| encEdge | 17785 | 14 | — | 0260-volume.js |
| nearSimples | 17800 | 12 | — | 0260-volume.js |
| nearSimple | 17812 | 1 | — | 0260-volume.js |
| shiftSq | 17814 | 1 | — | 0260-volume.js |
| encValues | 17816 | 1 | — | 0260-volume.js |
| encRound | 17818 | 39 | — | 0260-volume.js |
| encRect | 17859 | 33 | — | 0260-volume.js |
| encSum | 17894 | 28 | — | 0260-volume.js |
| encNumeric | 17924 | 6 | — | 0260-volume.js |
| encText | 17931 | 12 | — | 0260-volume.js |
| encExpr | 17945 | 13 | — | 0260-volume.js |
| encIntegral | 17960 | 20 | — | 0260-volume.js |
| encRegion | 17983 | 34 | — | 0260-volume.js |
| computeEnclosed | 18018 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18108 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18109 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18122 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18134 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18155 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18157 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18256 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18328 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18345 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18345 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18347 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18354 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18369 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18377 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18383 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18417 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18427 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18439 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18523 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18529 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18538 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18611 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18613 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18622 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18647 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18678 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18744 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18764 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18777 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18788 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18789 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18795 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18845 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18846 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18852 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18876 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18885 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18916 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18923 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18926 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18933 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18951 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18955 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18979 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18986 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18991 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18992 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19176 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19189 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19239 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19247 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19263 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19297 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19315 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19316 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19323 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19329 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19341 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19346 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19361 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19380 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19401 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19451 | 10 | — | 0290-3d-plot-1.js |
| labText | 19462 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19465 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19466 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19477 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19492 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19497 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19516 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19531 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19560 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19562 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19564 | 1 | — | 0290-3d-plot-1.js |
| digits | 19566 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19576 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19580 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19587 | 29 | — | 0290-3d-plot-1.js |
| digText | 19617 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19626 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19628 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19630 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19634 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19646 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19726 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19735 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19751 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19758 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19931 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19958 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19987 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20008 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20020 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20033 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20046 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20106 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20109 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20138 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20216 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20247 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20289 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20335 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20342 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20348 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20357 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20362 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20368 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20369 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20370 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20374 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20375 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20376 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20384 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20436 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20460 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20517 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20547 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20578 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20602 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20609 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20664 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20671 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20882 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20901 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20944 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20947 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20948 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20950 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20954 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20960 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21075 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21124 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21144 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21279 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21292 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21349 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21470 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21635 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21678 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21878 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21899 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21901 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21912 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21931 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21962 | 1 | — | 0310-3d-plot-3.js |
| pp | 21964 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21967 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21974 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21984 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21991 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22029 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22069 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22077 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22084 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22114 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22116 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22123 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22140 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22154 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22229 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22344 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22414 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22443 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22496 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22521 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22580 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22592 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22844 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22848 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23631 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23644 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23665 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23696 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23916 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23917 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23919 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23928 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23929 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23931 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23934 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23935 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23941 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23952 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23953 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23966 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23999 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24013 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24033 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24056 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24080 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24101 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24116 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24136 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24162 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24172 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24195 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24208 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24234 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24764 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24770 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24772 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24791 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24849 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24853 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24859 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24867 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24879 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25082 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25085 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25088 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25089 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25090 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25116 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25123 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25135 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25144 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25164 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25187 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25193 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25197 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25216 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25254 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25298 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25332 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25334 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25335 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25341 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25343 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25355 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25368 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25380 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25391 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25410 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25423 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25445 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25452 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25464 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25469 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25514 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25542 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25557 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25594 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25662 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25875 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25900 | 14 | — | 0380-user-definitions.js |
| noteNames | 25915 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25931 | 26 | — | 0380-user-definitions.js |
| renameDef | 25961 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25970 | 1 | — | 0380-user-definitions.js |
| openDefs | 25971 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26118 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26126 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26145 | 9 | — | 0390-exchange-rates.js |
| openRates | 26154 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26188 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26198 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26199 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26208 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26219 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26229 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26273 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26294 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26306 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26319 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26332 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26333 | 28 | — | 0400-history-search-selection.js |
| selKey | 26366 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26367 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26391 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26416 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26424 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26452 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26460 | 12 | — | 0400-history-search-selection.js |
| selMore | 26472 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26545 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26550 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26562 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26563 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26579 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26588 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26613 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26638 | 12 | — | 0410-memory-keys.js |
| showMemory | 26650 | 6 | — | 0410-memory-keys.js |
| memOp | 26662 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26679 | 3 | — | 0410-memory-keys.js |
| memAdd | 26682 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26732 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26749 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26759 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26765 | 5 | — | 0420-what-is-new.js |
| closeNews | 26772 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26773 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26818 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26841 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26842 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26845 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26856 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26858 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26887 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26897 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26902 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26911 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26961 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26963 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26979 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26988 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26997 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27015 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27037 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27055 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27064 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27081 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27084 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27090 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27099 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27109 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27120 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27144 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27165 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27166 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27180 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27186 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27192 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27207 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27311 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27318 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27346 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27352 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27361 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27368 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27377 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27382 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27387 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27388 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27389 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27398 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27403 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27414 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27421 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27445 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27448 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27465 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27496 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27503 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27506 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27509 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27513 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27524 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27543 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27762 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27780 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27782 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27790 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27793 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27802 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27809 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27816 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27844 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27845 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27849 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27861 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27875 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27937 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27970 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28059 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28072 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28105 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28168 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28170 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28206 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28213 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28215 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28216 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28218 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28218 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28219 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28221 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28223 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28224 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28227 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28231 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28231 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28233 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28234 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28235 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28237 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28239 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28252 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28258 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28261 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28262 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28266 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28327 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28337 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28347 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28450 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28525 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28575 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28648 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28688 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28693 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28699 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28757 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28764 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28766 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28786 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28787 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28788 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28790 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28793 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28794 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28840 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28855 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28859 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28865 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28871 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28917 | 1 | — | 0450-conversion.js |
| fuelFrom | 28918 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28921 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28940 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28942 | 5 | — | 0460-statistics-1.js |
| statNum | 28948 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28963 | 5 | — | 0460-statistics-1.js |
| statVal | 28972 | 4 | — | 0460-statistics-1.js |
| statPlain | 28984 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28995 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29007 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29019 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29032 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29039 | 4 | — | 0460-statistics-1.js |
| statMedian | 29049 | 1 | — | 0460-statistics-1.js |
| statSum | 29053 | 5 | — | 0460-statistics-1.js |
| statOne | 29059 | 17 | — | 0460-statistics-1.js |
| allSame | 29079 | 1 | — | 0460-statistics-1.js |
| statLine | 29082 | 17 | — | 0460-statistics-1.js |
| statR2 | 29101 | 10 | — | 0460-statistics-1.js |
| statModels | 29112 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29231 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29241 | 14 | — | 0460-statistics-1.js |
| slipKey | 29283 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29285 | 155 | — | 0460-statistics-1.js |
| importDecode | 29455 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29472 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29493 | 7 | — | 0460-statistics-1.js |
| importParse | 29501 | 33 | — | 0460-statistics-1.js |
| importFailText | 29534 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29545 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29560 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29635 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29659 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29665 | 2 | — | 0460-statistics-1.js |
| noteWord | 29669 | 1 | — | 0460-statistics-1.js |
| noteUses | 29671 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29685 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30361 | 9 | — | 0460-statistics-1.js |
| DISTS | 30371 | 7 | — | 0460-statistics-1.js |
| distCheck | 30380 | 7 | — | 0460-statistics-1.js |
| distPdf | 30388 | 14 | — | 0460-statistics-1.js |
| distMoments | 30423 | 7 | — | 0470-statistics-2.js |
| distRange | 30430 | 8 | — | 0470-statistics-2.js |
| distExpr | 30444 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30461 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30504 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30532 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30548 | 8 | — | 0470-statistics-2.js |
| tickNum | 30556 | 1 | — | 0470-statistics-2.js |
| binStep | 30560 | 10 | — | 0470-statistics-2.js |
| statPoly | 30571 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30592 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30594 | 1 | — | 0470-statistics-2.js |
| statsNow | 30600 | 1 | — | 0470-statistics-2.js |
| statsWith | 30607 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30619 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30642 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30656 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31394 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31779 | 1 | — | 0480-tools-1.js |
| toolMatches | 31780 | 6 | — | 0480-tools-1.js |
| toolTexts | 31791 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31804 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31813 | 4 | — | 0480-tools-1.js |
| toolMoment | 31822 | 1 | — | 0480-tools-1.js |
| toolCopy | 31823 | 1 | — | 0480-tools-1.js |
| toolKeep | 31824 | 1 | — | 0480-tools-1.js |
| toolMemo | 31826 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31827 | 1 | — | 0480-tools-1.js |
| itApi | 31828 | 8 | — | 0480-tools-1.js |
| loadCAD | 31837 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31843 | 4 | — | 0480-tools-1.js |
| cadApi | 31847 | 12 | — | 0480-tools-1.js |
| openCAD | 31859 | 4 | — | 0480-tools-1.js |
| pickCad | 31865 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31890 | 8 | — | 0480-tools-1.js |
| cadArrived | 31898 | 26 | — | 0480-tools-1.js |
| loadAR | 31925 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31928 | 4 | — | 0480-tools-1.js |
| arApi | 31934 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31941 | 3 | — | 0480-tools-1.js |
| loadTech | 31947 | 4 | — | 0480-tools-1.js |
| jsonOf | 31951 | 1 | — | 0480-tools-1.js |
| techApi | 31952 | 23 | — | 0480-tools-1.js |
| openTech | 31975 | 3 | — | 0480-tools-1.js |
| addToolLine | 31980 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31994 | 1 | — | 0480-tools-1.js |
| itKindOf | 31999 | 15 | — | 0480-tools-1.js |
| itWork | 32014 | 4 | — | 0480-tools-1.js |
| itPreview | 32019 | 8 | — | 0480-tools-1.js |
| itCommit | 32028 | 8 | — | 0480-tools-1.js |
| updateItBand | 32039 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32055 | 3 | — | 0480-tools-1.js |
| useTool | 32058 | 11 | — | 0480-tools-1.js |
| toolRow | 32069 | 5 | — | 0480-tools-1.js |
| openTools | 32074 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32140 | 2 | — | 0480-tools-1.js |
| PV | 32143 | 23 | — | 0480-tools-1.js |
| PHYS | 32168 | 144 | — | 0480-tools-1.js |
| sigDigits | 32313 | 8 | — | 0480-tools-1.js |
| sigRound | 32323 | 13 | — | 0480-tools-1.js |
| unitShow | 32337 | 1 | — | 0480-tools-1.js |
| supNum | 32338 | 1 | — | 0480-tools-1.js |
| unitDim | 32341 | 8 | — | 0480-tools-1.js |
| physValue | 32351 | 14 | — | 0480-tools-1.js |
| physParse | 32366 | 6 | — | 0480-tools-1.js |
| physSolve | 32373 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32414 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32615 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32616 | 1 | — | 0480-tools-1.js |
| prRng | 32619 | 5 | — | 0480-tools-1.js |
| prGcd | 32624 | 1 | — | 0480-tools-1.js |
| prQ | 32625 | 1 | — | 0480-tools-1.js |
| prQtext | 32626 | 1 | — | 0480-tools-1.js |
| prPoly | 32629 | 9 | — | 0480-tools-1.js |
| prMake | 32639 | 75 | — | 0480-tools-1.js |
| prSteps | 32715 | 1 | — | 0480-tools-1.js |
| prAsk | 32716 | 6 | — | 0480-tools-1.js |
| prAnswer | 32723 | 8 | — | 0480-tools-1.js |
| prParts | 32732 | 7 | — | 0480-tools-1.js |
| prJudge | 32740 | 23 | — | 0480-tools-1.js |
| prHint | 32764 | 11 | — | 0480-tools-1.js |
| prRedo | 32775 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32776 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32777 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32781 | 2 | — | 0480-tools-1.js |
| prIsIT | 32783 | 1 | — | 0480-tools-1.js |
| prSub | 32784 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32785 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32786 | 76 | — | 0480-tools-1.js |
| prAskIT | 32862 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32888 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32900 | 18 | — | 0480-tools-1.js |
| prHintIT | 32919 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32947 | 32 | — | 0480-tools-1.js |
| itGoName | 33095 | 6 | — | 0490-tools-2.js |
| itGo | 33101 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33106 | 23 | — | 0490-tools-2.js |
| openITIndex | 33129 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33143 | 13 | — | 0490-tools-2.js |
| prPrint | 33156 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33166 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33276 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33360 | 1 | — | 0490-tools-2.js |
| cardOf | 33369 | 1 | — | 0490-tools-2.js |
| levelName | 33370 | 1 | — | 0490-tools-2.js |
| openLearn | 33371 | 30 | — | 0490-tools-2.js |
| cardGraph | 33402 | 34 | — | 0490-tools-2.js |
| cardExample | 33440 | 18 | — | 0490-tools-2.js |
| cardSection | 33458 | 1 | — | 0490-tools-2.js |
| symLearned | 33475 | 1 | — | 0490-tools-2.js |
| symDictInto | 33476 | 26 | — | 0490-tools-2.js |
| symExample | 33506 | 7 | — | 0490-tools-2.js |
| symSlider | 33514 | 25 | — | 0490-tools-2.js |
| openSymCard | 33540 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33567 | 33 | — | 0490-tools-2.js |
| openCard | 33601 | 34 | — | 0490-tools-2.js |
| autoArgs | 33636 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33646 | 27 | — | 0490-tools-2.js |
| keyWhere | 33677 | 8 | — | 0490-tools-2.js |
| howShown | 33685 | 1 | — | 0490-tools-2.js |
| howGo | 33686 | 1 | — | 0490-tools-2.js |
| howRow | 33687 | 9 | — | 0490-tools-2.js |
| cardForLine | 33697 | 24 | — | 0490-tools-2.js |
| cardKeys | 33722 | 1 | — | 0490-tools-2.js |
| cardHow | 33727 | 7 | — | 0490-tools-2.js |
| lsE | 33735 | 1 | — | 0490-tools-2.js |
| lsS | 33736 | 1 | — | 0490-tools-2.js |
| lessonFill | 33747 | 10 | — | 0490-tools-2.js |
| prHow | 33758 | 1 | — | 0490-tools-2.js |
| unitSheet | 33761 | 10 | — | 0490-tools-2.js |
| newestLine | 33774 | 1 | — | 0490-tools-2.js |
| openToolId | 33775 | 1 | — | 0490-tools-2.js |
| open3dTry | 33776 | 7 | — | 0490-tools-2.js |
| needLine | 33783 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33784 | 36 | — | 0490-tools-2.js |
| openAppCard | 33820 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33839 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33844 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33852 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33864 | 8 | — | 0500-lists.js |
| openLists | 33872 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33882 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33948 | 2 | — | 0510-result-actions.js |
| copyActs | 33950 | 1 | — | 0510-result-actions.js |
| valueSheet | 33951 | 6 | — | 0510-result-actions.js |
| resultSheet | 33965 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33978 | 7 | — | 0510-result-actions.js |
| keepResult | 33992 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34165 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34370 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34407 | 10 | — | 0520-settings.js |
| fitBar | 34423 | 8 | — | 0520-settings.js |
| fitEntry | 34441 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34457 | 10 | — | 0520-settings.js |
| precisionSheet | 34468 | 14 | — | 0520-settings.js |
| cycle | 34482 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34508 | 5 | — | 0530-about.js |
| shareApp | 34514 | 6 | — | 0530-about.js |
| sendFeedback | 34522 | 9 | — | 0530-about.js |
| openAbout | 34531 | 51 | — | 0530-about.js |
| loadLicenses | 34583 | 10 | — | 0530-about.js |
| openLicenses | 34593 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34623 | 1 | — | 0540-pro.js |
| proPrompt | 34629 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34666 | 5 | — | 0540-pro.js |
| openTerms | 34674 | 1 | — | 0540-pro.js |
| cautionLine | 34680 | 4 | — | 0540-pro.js |
| joinSentences | 34685 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34690 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34702 | 1 | — | 0540-pro.js |
| PRO_LINE | 34704 | 24 | — | 0540-pro.js |
| PRO_INFO | 34729 | 32 | — | 0540-pro.js |
| proFeatures | 34765 | 7 | — | 0540-pro.js |
| proIco | 34795 | 6 | — | 0540-pro.js |
| freeFeatures | 34802 | 6 | — | 0540-pro.js |
| openPro | 34808 | 7 | — | 0540-pro.js |
| proStrip | 34819 | 18 | — | 0540-pro.js |
| fillPro | 34837 | 78 | — | 0540-pro.js |
| buyPro | 34915 | 4 | — | 0540-pro.js |
| restorePro | 34919 | 5 | — | 0540-pro.js |
| proChanged | 34925 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34941 | 30 | — | 0550-export.js |
| plainNumber | 34976 | 4 | — | 0550-export.js |
| clearHistImport | 34988 | 4 | histImport | 0550-export.js |
| importHistory | 34992 | 6 | histImport | 0550-export.js |
| csvContext | 35013 | 6 | — | 0550-export.js |
| readContext | 35019 | 13 | — | 0550-export.js |
| mapSnapshot | 35032 | 1 | — | 0550-export.js |
| fitFormOk | 35037 | 1 | — | 0550-export.js |
| histArith | 35043 | 28 | — | 0550-export.js |
| histValueOk | 35071 | 1 | — | 0550-export.js |
| histDec | 35079 | 1 | — | 0550-export.js |
| histKindCell | 35087 | 1 | — | 0550-export.js |
| histValueCell | 35094 | 1 | — | 0550-export.js |
| histSolFits | 35097 | 9 | — | 0550-export.js |
| histValueFits | 35109 | 21 | — | 0550-export.js |
| histToolFromFile | 35134 | 15 | — | 0550-export.js |
| histKeyExpr | 35150 | 1 | — | 0550-export.js |
| histFromComma | 35152 | 7 | — | 0550-export.js |
| histFromFile | 35163 | 6 | — | 0550-export.js |
| histExprFromFile | 35172 | 4 | — | 0550-export.js |
| histMinute | 35178 | 1 | — | 0550-export.js |
| histFileSame | 35191 | 23 | — | 0550-export.js |
| histAnswerKey | 35217 | 6 | — | 0550-export.js |
| histSameLine | 35226 | 2 | — | 0550-export.js |
| renumberRead | 35232 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35247 | 6 | — | 0550-export.js |
| parseHistoryFile | 35254 | 91 | — | 0550-export.js |
| histCsvKey | 35370 | 1 | — | 0550-export.js |
| readHistoryFile | 35379 | 85 | histPinned | 0550-export.js |
| historyFileText | 35468 | 1 | — | 0550-export.js |
| exportHistory | 35471 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35502 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35507 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35515 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35525 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35531 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35540 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35558 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35588 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35611 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35618 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35653 | 7 | — | 0570-back-pause.js |
| resetKeys | 35664 | 5 | — | 0570-back-pause.js |
| resetSheet | 35669 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35694 | 12 | — | 0570-back-pause.js |
| undoReady | 35708 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35712 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35714 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35717 | 7 | — | 0570-back-pause.js |
| resetAll | 35724 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35754 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35763 | 23 | — | 0570-back-pause.js |
| defsOf | 35786 | 1 | — | 0570-back-pause.js |
| namesGone | 35788 | 10 | — | 0570-back-pause.js |
| putBackLater | 35801 | 7 | — | 0570-back-pause.js |
| lostSheet | 35810 | 10 | — | 0570-back-pause.js |
| resetUndo | 35820 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35881 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35890 | 4 | — | 0570-back-pause.js |
| plainObj | 35894 | 1 | — | 0570-back-pause.js |
| keptInner | 35896 | 1 | — | 0570-back-pause.js |
| nameOk | 35898 | 1 | — | 0570-back-pause.js |
| textOk | 35899 | 1 | — | 0570-back-pause.js |
| defVarOk | 35900 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35901 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35904 | 2 | — | 0570-back-pause.js |
| backupValue | 35907 | 56 | — | 0570-back-pause.js |
| backupCheck | 35966 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36015 | 4 | — | 0570-back-pause.js |
| utf8Size | 36040 | 10 | — | 0570-back-pause.js |
| megabytes | 36050 | 1 | — | 0570-back-pause.js |
| groupedInt | 36051 | 1 | — | 0570-back-pause.js |
| backupOver | 36053 | 35 | — | 0570-back-pause.js |
| backupData | 36089 | 24 | — | 0570-back-pause.js |
| backupExport | 36113 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36150 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36164 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36182 | 13 | — | 0570-back-pause.js |
| backupArrived | 36196 | 7 | — | 0570-back-pause.js |
| backupSheet | 36204 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36234 | 1 | — | 0570-back-pause.js |
| defineEach | 36236 | 12 | — | 0570-back-pause.js |
| backupApply | 36248 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36299 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36300 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36333 | 3 | — | 0580-boot.js |
| activeSkin | 36336 | 1 | — | 0580-boot.js |
| skinFace | 36338 | 6 | — | 0580-boot.js |
| openSettingAt | 36345 | 8 | — | 0580-boot.js |
| openThemes | 36354 | 5 | — | 0580-boot.js |
| closeSkinTip | 36364 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36365 | 21 | skinTip | 0580-boot.js |
| tellBars | 36389 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36399 | 7 | — | 0580-boot.js |
| addKeyHint | 36407 | 4 | — | 0580-boot.js |
| syncKeyHints | 36411 | 6 | — | 0580-boot.js |
| fitKeyHints | 36419 | 13 | — | 0580-boot.js |
| applyTheme | 36433 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36464 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36488 | 20 | — | 0580-boot.js |
| chooseLanguage | 36511 | 5 | — | 0580-boot.js |
| langAutoLabel | 36517 | 5 | — | 0580-boot.js |
| langAutoNote | 36522 | 1 | — | 0580-boot.js |
| setLanguage | 36523 | 25 | — | 0580-boot.js |
| boot | 36572 | 28 | — | 0580-boot.js |
| startupMark | 36605 | 8 | — | 0580-boot.js |
| startEngine | 36613 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
