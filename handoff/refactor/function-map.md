# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,657、ページの関数の一番上の関数 1,607、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22793 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30635 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29664 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24180 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5167 | 254 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22537 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25616 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27520 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13418 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34150 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16347 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24832 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21623 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32395 | 193 | tools | 0480-tools-1.js |
| openWhole | 8857 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18941 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31373 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20616 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19707 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16570 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21415 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29264 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11162 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25933 | 147 | user definitions | 0380-user-definitions.js |
| PHYS | 32149 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17133 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16092 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15845 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14120 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21089 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11324 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1691 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2683 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27754 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1565 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10587 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1698 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2188 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2424 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26107 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7987 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2648 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26235 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29537 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1695 | 46 | 2 | keepLine, releaseKept |
| histSel | 1673 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1700 | 7 | 2 | liveCell, liveCellOff |
| page | 1982 | 7 | 2 | setPage, settingsChanged |
| sugData | 12240 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1675 | 5 | 2 | memAdd, memOp |
| backupTip | 36285 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1673 | 4 | 2 | closeNews, showNews |
| fromBand | 1701 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 541 | 3 | 2 | ansAgain, ansBack |
| committing | 5144 | 3 | 2 | commit, commitWork |
| stopping | 5144 | 3 | 2 | commit, commitWork |
| skinTip | 36350 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1673 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1700 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1771 | 2 | 2 | autoFold, foldKeys |
| refitT | 759 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 840 | 1 | 2 | openSettings, saveSettings |
| livePending | 1699 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5144 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11697 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12240 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34971 | 1 | 2 | clearHistImport, importHistory |
| S | 808 | 81 | 1 | openSettings |
| NF | 879 | 45 | 1 | applyNumFmt |
| commaMode | 879 | 35 | 1 | applyNumFmt |
| engineReady | 3243 | 11 | 1 | startEngine |
| ansNos | 1582 | 8 | 1 | setAnsNos |
| PRO | 1131 | 6 | 1 | proChanged |
| keysFolded | 2232 | 6 | 1 | foldKeys |
| dualKeys | 2188 | 5 | 1 | applyDualKeys |
| histTouching | 1714 | 4 | 1 | histTouchEnd |
| rpnKeys | 2141 | 4 | 1 | buildKeypad |
| digitsSeen | 26964 | 4 | 1 | digitsMark |
| histReveal | 1704 | 3 | 1 | revealHistLine |
| pinch | 1831 | 3 | 1 | bindPinch |
| engineName | 34484 | 3 | 1 | startEngine |
| toastTimer | 347 | 2 | 1 | toast |
| ansFromPage | 551 | 2 | 1 | setAnsFromPage |
| liveRes | 1699 | 2 | 1 | showPreview |
| progEl | 2360 | 2 | 1 | progBand |
| previewTimer | 3243 | 2 | 1 | exprChanged |
| busyTimer | 5144 | 2 | 1 | commitWork |
| flashTimer | 5442 | 2 | 1 | flashRecorded |
| heldTimer | 362 | 1 | 1 | heldNote |
| fitScales | 759 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 332 | 1 | — | 0020-helpers.js |
| trf | 335 | 1 | — | 0020-helpers.js |
| debounce | 340 | 1 | — | 0020-helpers.js |
| vibrate | 341 | 1 | — | 0020-helpers.js |
| own | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 363 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 368 | 4 | — | 0020-helpers.js |
| copyText | 374 | 4 | — | 0020-helpers.js |
| openUrl | 378 | 4 | — | 0020-helpers.js |
| manualLang | 392 | 1 | — | 0020-helpers.js |
| manualUrl | 393 | 1 | — | 0020-helpers.js |
| manualPdf | 394 | 1 | — | 0020-helpers.js |
| loadManual | 395 | 11 | — | 0020-helpers.js |
| openManualWeb | 407 | 4 | — | 0020-helpers.js |
| openManual | 412 | 13 | — | 0020-helpers.js |
| renderManual | 425 | 32 | — | 0020-helpers.js |
| manualGo | 457 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 557 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 737 | 1 | — | 0040-settings.js |
| clampText | 738 | 1 | — | 0040-settings.js |
| textFactor | 739 | 1 | — | 0040-settings.js |
| textScale | 740 | 1 | — | 0040-settings.js |
| histScale | 741 | 1 | — | 0040-settings.js |
| wrapMode | 749 | 1 | — | 0040-settings.js |
| wrapChars | 750 | 1 | — | 0040-settings.js |
| applyWrap | 751 | 5 | — | 0040-settings.js |
| applyTextSize | 760 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 776 | 5 | refitT | 0040-settings.js |
| setTextFactor | 783 | 8 | — | 0040-settings.js |
| saveSettings | 841 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 861 | 4 | — | 0050-number-format.js |
| localeFormat | 868 | 11 | — | 0050-number-format.js |
| groupLike | 886 | 14 | — | 0050-number-format.js |
| applyNumFmt | 901 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 933 | 14 | — | 0050-number-format.js |
| isDigit | 947 | 1 | — | 0050-number-format.js |
| ungroupDots | 953 | 5 | — | 0050-number-format.js |
| toInternal | 958 | 10 | — | 0050-number-format.js |
| basedPoint | 969 | 1 | — | 0050-number-format.js |
| toDisplay | 971 | 8 | — | 0050-number-format.js |
| mathSource | 996 | 13 | — | 0050-number-format.js |
| commaMath | 1010 | 17 | — | 0050-number-format.js |
| decSign | 1028 | 1 | — | 0050-number-format.js |
| digitSpaces | 1040 | 23 | — | 0050-number-format.js |
| groupedRun | 1066 | 11 | — | 0050-number-format.js |
| barsProblem | 1080 | 5 | — | 0050-number-format.js |
| formatProblem | 1086 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1132 | 8 | — | 0060-pro.js |
| proOffered | 1140 | 1 | — | 0060-pro.js |
| hasPro | 1141 | 1 | — | 0060-pro.js |
| proGate | 1212 | 6 | — | 0060-pro.js |
| maxPrecision | 1218 | 1 | — | 0060-pro.js |
| try3dLeft | 1228 | 4 | — | 0060-pro.js |
| can3d | 1232 | 1 | — | 0060-pro.js |
| may3d | 1234 | 1 | — | 0060-pro.js |
| open3dOk | 1236 | 6 | — | 0060-pro.js |
| startTry3d | 1242 | 6 | — | 0060-pro.js |
| endTry3d | 1249 | 7 | — | 0060-pro.js |
| showTry3d | 1256 | 1 | — | 0060-pro.js |
| trycadLeft | 1261 | 1 | — | 0060-pro.js |
| trycadMark | 1265 | 1 | — | 0060-pro.js |
| trycadWasOn | 1266 | 1 | — | 0060-pro.js |
| cadOk | 1267 | 12 | — | 0060-pro.js |
| endTrycad | 1279 | 6 | — | 0060-pro.js |
| left3d | 1287 | 6 | — | 0060-pro.js |
| reviewApi | 1317 | 4 | — | 0060-pro.js |
| reviewRec | 1321 | 1 | — | 0060-pro.js |
| installTime | 1329 | 6 | — | 0060-pro.js |
| reviewWhy | 1336 | 22 | — | 0060-pro.js |
| reviewMoment | 1359 | 6 | — | 0060-pro.js |
| askReview | 1365 | 6 | — | 0060-pro.js |
| reviewNote | 1371 | 1 | — | 0060-pro.js |
| noteUse | 1377 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1382 | 9 | — | 0060-pro.js |
| reviewDone | 1392 | 7 | — | 0060-pro.js |
| decimalsOnly | 1406 | 1 | — | 0060-pro.js |
| optsFor | 1407 | 4 | — | 0060-pro.js |
| addNotes | 1414 | 4 | — | 0060-pro.js |
| exactBeside | 1421 | 4 | — | 0060-pro.js |
| plainerForms | 1425 | 17 | — | 0060-pro.js |
| engineOpts | 1442 | 7 | — | 0060-pro.js |
| timeLimit | 1472 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1490 | 14 | — | 0070-history.js |
| histLineCheck | 1530 | 16 | — | 0070-history.js |
| validAnsNo | 1546 | 1 | — | 0070-history.js |
| histNoOf | 1564 | 1 | — | 0070-history.js |
| numberLines | 1567 | 6 | histNo | 0070-history.js |
| ansSkip | 1581 | 1 | — | 0070-history.js |
| setAnsNos | 1590 | 4 | ansNos | 0070-history.js |
| ansOf | 1596 | 13 | — | 0070-history.js |
| ansFollowHistory | 1611 | 12 | — | 0070-history.js |
| ansNowIndex | 1624 | 6 | — | 0070-history.js |
| toAsk | 1645 | 1 | — | 0070-history.js |
| askUses | 1646 | 16 | — | 0070-history.js |
| saveHistoryNow | 1663 | 1 | — | 0070-history.js |
| trimHistory | 1666 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1725 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1731 | 1 | — | 0080-elements-1.js |
| histUser | 1732 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1733 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1759 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1774 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1785 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1807 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1813 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1832 | 1 | — | 0080-elements-1.js |
| pinchApply | 1835 | 9 | — | 0080-elements-1.js |
| freezeLong | 1848 | 9 | — | 0080-elements-1.js |
| thawLong | 1857 | 1 | — | 0080-elements-1.js |
| bindPinch | 1858 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1968 | 1 | — | 0080-elements-1.js |
| makeKey | 2007 | 44 | — | 0080-elements-1.js |
| bindPress | 2054 | 26 | — | 0080-elements-1.js |
| openVarPop | 2083 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2097 | 1 | — | 0080-elements-1.js |
| symPage | 2101 | 23 | — | 0080-elements-1.js |
| symFields | 2125 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2142 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2190 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2213 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2214 | 12 | — | 0080-elements-1.js |
| foldKeys | 2233 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2249 | 35 | — | 0080-elements-1.js |
| setPage | 2284 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2297 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2310 | 9 | — | 0080-elements-1.js |
| progOn | 2330 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2331 | 4 | — | 0080-elements-1.js |
| progType | 2336 | 7 | — | 0080-elements-1.js |
| progInt | 2344 | 5 | — | 0080-elements-1.js |
| progParts | 2349 | 11 | — | 0080-elements-1.js |
| progBand | 2361 | 10 | progEl | 0080-elements-1.js |
| progSave | 2371 | 1 | — | 0080-elements-1.js |
| rpnClean | 2387 | 10 | — | 0080-elements-1.js |
| rpnItem | 2398 | 8 | — | 0080-elements-1.js |
| rpnLine | 2407 | 1 | — | 0080-elements-1.js |
| rpnFill | 2409 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2416 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2423 | 1 | — | 0080-elements-1.js |
| rpnSave | 2425 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2426 | 1 | — | 0080-elements-1.js |
| rpnKey | 2430 | 7 | — | 0080-elements-1.js |
| rpnArg | 2440 | 14 | — | 0080-elements-1.js |
| rpnWork | 2457 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2467 | 1 | — | 0080-elements-1.js |
| rpnTake | 2468 | 15 | — | 0080-elements-1.js |
| rpnOp | 2483 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2508 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2519 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2530 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2536 | 7 | — | 0080-elements-1.js |
| rpnShown | 2547 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2560 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2591 | 6 | — | 0080-elements-1.js |
| progRefresh | 2598 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2603 | 37 | — | 0080-elements-1.js |
| offerUndo | 2649 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2654 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2672 | 8 | — | 0080-elements-1.js |
| tgt | 2684 | 1 | — | 0080-elements-1.js |
| targetChanged | 2685 | 1 | — | 0080-elements-1.js |
| boxSelected | 2687 | 1 | — | 0080-elements-1.js |
| insert | 2688 | 32 | — | 0080-elements-1.js |
| naturalKey | 2725 | 17 | — | 0080-elements-1.js |
| naturalMove | 2744 | 11 | — | 0080-elements-1.js |
| mlOn | 2762 | 1 | — | 0080-elements-1.js |
| mlSetup | 2773 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2802 | 1 | — | 0080-elements-1.js |
| mlFromField | 2805 | 12 | — | 0080-elements-1.js |
| mlChanged | 2818 | 12 | — | 0080-elements-1.js |
| mlWords | 2831 | 5 | — | 0080-elements-1.js |
| mlTeX | 2841 | 15 | — | 0080-elements-1.js |
| mlInsert | 2857 | 11 | — | 0080-elements-1.js |
| mlAction | 2869 | 9 | — | 0080-elements-1.js |
| action | 2878 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2968 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3086 | 14 | — | 0080-elements-1.js |
| autosize | 3100 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3122 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3129 | 15 | — | 0080-elements-1.js |
| revealX | 3144 | 15 | — | 0080-elements-1.js |
| focusExpr | 3159 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3177 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3210 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3226 | 7 | — | 0090-elements-2.js |
| normalizeField | 3233 | 7 | — | 0090-elements-2.js |
| noteField | 3250 | 9 | — | 0090-elements-2.js |
| stepField | 3259 | 13 | — | 0090-elements-2.js |
| syncTyping | 3274 | 1 | — | 0090-elements-2.js |
| exprChanged | 3275 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3296 | 1 | — | 0090-elements-2.js |
| asRead | 3297 | 1 | — | 0090-elements-2.js |
| treeProblem | 3299 | 16 | — | 0090-elements-2.js |
| isOpen | 3316 | 1 | — | 0090-elements-2.js |
| updateMathView | 3320 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3350 | 8 | — | 0090-elements-2.js |
| mathMarks | 3361 | 9 | — | 0090-elements-2.js |
| naturalSource | 3373 | 8 | — | 0090-elements-2.js |
| revealAt | 3381 | 10 | — | 0090-elements-2.js |
| revealIn | 3392 | 5 | — | 0090-elements-2.js |
| inputNotes | 3429 | 74 | — | 0090-elements-2.js |
| withNotes | 3505 | 10 | — | 0090-elements-2.js |
| previewFor | 3517 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3542 | 9 | — | 0090-elements-2.js |
| previewRefs | 3554 | 9 | — | 0090-elements-2.js |
| runPreview | 3563 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3600 | 16 | — | 0090-elements-2.js |
| shownText | 3617 | 6 | — | 0090-elements-2.js |
| displayResult | 3623 | 6 | — | 0090-elements-2.js |
| copyResultText | 3631 | 5 | — | 0090-elements-2.js |
| latexOf | 3639 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3673 | 20 | — | 0090-elements-2.js |
| ungroupText | 3695 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3701 | 4 | — | 0090-elements-2.js |
| resultText | 3705 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3716 | 40 | — | 0090-elements-2.js |
| supText | 3769 | 1 | — | 0090-elements-2.js |
| topApprox | 3771 | 13 | — | 0090-elements-2.js |
| resultLines | 3785 | 7 | — | 0090-elements-2.js |
| hasUnits | 3793 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3799 | 7 | — | 0090-elements-2.js |
| numberNodes | 3809 | 41 | — | 0090-elements-2.js |
| plainInto | 3851 | 14 | — | 0090-elements-2.js |
| groupText | 3871 | 14 | — | 0090-elements-2.js |
| mathWords | 3889 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3953 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3984 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4021 | 7 | — | 0090-elements-2.js |
| showResult | 4028 | 20 | — | 0090-elements-2.js |
| showReply | 4048 | 1 | — | 0090-elements-2.js |
| fitLines | 4051 | 27 | — | 0090-elements-2.js |
| isMathWord | 4081 | 1 | — | 0090-elements-2.js |
| mathResult | 4084 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4224 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4225 | 6 | — | 0090-elements-2.js |
| localMessage | 4231 | 13 | — | 0090-elements-2.js |
| sayable | 4252 | 1 | — | 0090-elements-2.js |
| POLE | 4253 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4254 | 1 | — | 0090-elements-2.js |
| typedCall | 4256 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4260 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4271 | 1 | — | 0100-giac-1.js |
| casKind | 4275 | 4 | — | 0100-giac-1.js |
| lateReply | 4279 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4281 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4292 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4293 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4303 | 7 | — | 0100-giac-1.js |
| casHint | 4311 | 13 | — | 0100-giac-1.js |
| casLoad | 4327 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4331 | 9 | — | 0100-giac-1.js |
| casFailText | 4342 | 1 | — | 0100-giac-1.js |
| casPlain | 4349 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4350 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4355 | 6 | — | 0100-giac-1.js |
| casSame | 4363 | 5 | — | 0100-giac-1.js |
| casNum | 4384 | 7 | — | 0100-giac-1.js |
| casClose | 4393 | 4 | — | 0100-giac-1.js |
| ckVerdict | 4397 | 1 | — | 0100-giac-1.js |
| listOf | 4398 | 1 | — | 0100-giac-1.js |
| casCheck | 4399 | 106 | — | 0100-giac-1.js |
| casBoolNum | 4506 | 4 | — | 0100-giac-1.js |
| casDefinite | 4515 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4567 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4597 | 21 | — | 0100-giac-1.js |
| topSplit | 4619 | 9 | — | 0100-giac-1.js |
| casAngled | 4633 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4639 | 12 | — | 0100-giac-1.js |
| casSigned | 4654 | 9 | — | 0100-giac-1.js |
| casTry | 4663 | 132 | casUsed | 0100-giac-1.js |
| withGiac | 4800 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4821 | 64 | — | 0100-giac-1.js |
| whyNone | 4886 | 6 | — | 0100-giac-1.js |
| topArgs | 4893 | 10 | — | 0100-giac-1.js |
| orderNote | 4907 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4910 | 1 | — | 0100-giac-1.js |
| engineForm | 4911 | 1 | — | 0100-giac-1.js |
| exactAgain | 4922 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4933 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4971 | 15 | — | 0100-giac-1.js |
| quantityName | 4986 | 1 | — | 0100-giac-1.js |
| dimText | 4988 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5000 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5005 | 25 | — | 0100-giac-1.js |
| showPreview | 5038 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5050 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5051 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5052 | 36 | — | 0100-giac-1.js |
| inchHint | 5091 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5102 | 1 | — | 0100-giac-1.js |
| symbolNote | 5105 | 20 | — | 0100-giac-1.js |
| inchNote | 5125 | 11 | — | 0100-giac-1.js |
| cutMessage | 5137 | 6 | — | 0100-giac-1.js |
| commit | 5155 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5167 | 254 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5436 | 1 | — | 0100-giac-1.js |
| keptStale | 5437 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5439 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5443 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5450 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5494 | 19 | — | 0100-giac-1.js |
| releaseKept | 5515 | 31 | kept | 0100-giac-1.js |
| keptCut | 5552 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5600 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5624 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5634 | 16 | — | 0100-giac-1.js |
| definitionMade | 5650 | 30 | — | 0100-giac-1.js |
| setInput | 5680 | 11 | — | 0100-giac-1.js |
| hasAns | 5697 | 1 | — | 0110-giac-2.js |
| ansResolved | 5698 | 14 | — | 0110-giac-2.js |
| ansAgain | 5717 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5741 | 7 | — | 0110-giac-2.js |
| announce | 5773 | 7 | — | 0110-giac-2.js |
| formBoxes | 5806 | 1 | — | 0110-giac-2.js |
| cfRow | 5808 | 1 | — | 0110-giac-2.js |
| cfCol | 5809 | 1 | — | 0110-giac-2.js |
| cfOp | 5810 | 1 | — | 0110-giac-2.js |
| cfBig | 5811 | 1 | — | 0110-giac-2.js |
| cfT | 5812 | 1 | — | 0110-giac-2.js |
| cfLbl | 5813 | 1 | — | 0110-giac-2.js |
| textWidth | 5913 | 1 | — | 0110-giac-2.js |
| cfTeX | 5915 | 1 | — | 0110-giac-2.js |
| renderTeX | 5916 | 4 | — | 0110-giac-2.js |
| scanBox | 5924 | 11 | — | 0110-giac-2.js |
| boxText | 5936 | 5 | — | 0110-giac-2.js |
| isName | 5941 | 1 | — | 0110-giac-2.js |
| asUnknown | 5944 | 5 | — | 0110-giac-2.js |
| formUnknown | 5952 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5954 | 9 | — | 0110-giac-2.js |
| formVar | 5964 | 5 | — | 0110-giac-2.js |
| formValue | 5969 | 10 | — | 0110-giac-2.js |
| eqNames | 5980 | 4 | — | 0110-giac-2.js |
| countEq | 5984 | 1 | — | 0110-giac-2.js |
| formProblems | 5986 | 36 | — | 0110-giac-2.js |
| formMissing | 6023 | 9 | — | 0110-giac-2.js |
| openForm | 6033 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6156 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6218 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6242 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6292 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6296 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6331 | 7 | — | 0110-giac-2.js |
| showCellPos | 6338 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6343 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6371 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6381 | 1 | — | 0110-giac-2.js |
| buildEquations | 6382 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6416 | 2 | — | 0110-giac-2.js |
| removeEquation | 6418 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6429 | 6 | — | 0110-giac-2.js |
| eqSide | 6436 | 5 | — | 0110-giac-2.js |
| solveExpr | 6441 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6455 | 4 | — | 0110-giac-2.js |
| closeForm | 6459 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6471 | 4 | — | 0110-giac-2.js |
| focusBox | 6478 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6487 | 11 | — | 0110-giac-2.js |
| formEnter | 6501 | 17 | — | 0110-giac-2.js |
| formChanged | 6518 | 68 | — | 0110-giac-2.js |
| revealResult | 6590 | 14 | — | 0110-giac-2.js |
| formInsert | 6605 | 17 | — | 0110-giac-2.js |
| formCalculate | 6622 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6655 | 8 | — | 0110-giac-2.js |
| formRestore | 6663 | 8 | — | 0110-giac-2.js |
| formRemember | 6672 | 19 | — | 0110-giac-2.js |
| keepDraft | 6694 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6699 | 5 | — | 0110-giac-2.js |
| formStep | 6705 | 14 | — | 0110-giac-2.js |
| formClear | 6719 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6730 | 23 | — | 0110-giac-2.js |
| matrixCells | 6754 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6764 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6777 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6794 | 11 | — | 0110-giac-2.js |
| pasteValue | 6807 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6815 | 10 | — | 0110-giac-2.js |
| pastedValues | 6826 | 12 | — | 0110-giac-2.js |
| pasteText | 6840 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6846 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6913 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6922 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6951 | 27 | — | 0110-giac-2.js |
| parseBlock | 6978 | 17 | — | 0110-giac-2.js |
| formPaste | 6995 | 42 | — | 0110-giac-2.js |
| splitTop | 7039 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7050 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7093 | 9 | — | 0110-giac-2.js |
| hasX | 7108 | 1 | — | 0110-giac-2.js |
| r6 | 7109 | 1 | — | 0110-giac-2.js |
| eqVars | 7110 | 4 | — | 0110-giac-2.js |
| formGraphable | 7114 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7134 | 12 | — | 0110-giac-2.js |
| around | 7146 | 1 | — | 0110-giac-2.js |
| pairText | 7147 | 1 | — | 0110-giac-2.js |
| formGraph | 7148 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7232 | 11 | — | 0120-giac-3.js |
| plotSystem | 7244 | 15 | — | 0120-giac-3.js |
| matrixRows | 7270 | 15 | — | 0120-giac-3.js |
| graphRoute | 7285 | 32 | — | 0120-giac-3.js |
| graphOf | 7317 | 23 | — | 0120-giac-3.js |
| graphLabel | 7341 | 2 | — | 0120-giac-3.js |
| plottable | 7348 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7357 | 1 | — | 0120-giac-3.js |
| beforeClose | 7359 | 4 | — | 0120-giac-3.js |
| selectBox | 7365 | 17 | — | 0120-giac-3.js |
| firstPart | 7384 | 1 | — | 0120-giac-3.js |
| referenceParts | 7398 | 1 | — | 0120-giac-3.js |
| referenceText | 7399 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7400 | 1 | — | 0120-giac-3.js |
| lineRefs | 7402 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7403 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7425 | 16 | — | 0120-giac-3.js |
| rowValue | 7471 | 8 | — | 0120-giac-3.js |
| insertText | 7482 | 1 | — | 0120-giac-3.js |
| wrapValue | 7483 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7486 | 7 | — | 0120-giac-3.js |
| roundHowText | 7494 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7500 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7506 | 1 | — | 0120-giac-3.js |
| sureZeros | 7511 | 5 | — | 0120-giac-3.js |
| farFrom | 7517 | 8 | — | 0120-giac-3.js |
| halfUlp | 7526 | 1 | — | 0120-giac-3.js |
| keptValue | 7534 | 7 | — | 0120-giac-3.js |
| applyUnc | 7543 | 1 | — | 0120-giac-3.js |
| settlePM | 7548 | 1 | — | 0120-giac-3.js |
| settleUnc | 7553 | 22 | — | 0120-giac-3.js |
| pmRight | 7592 | 1 | — | 0120-giac-3.js |
| lossKind | 7593 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7608 | 1 | — | 0120-giac-3.js |
| lossFound | 7611 | 18 | — | 0120-giac-3.js |
| settleLoss | 7631 | 34 | — | 0120-giac-3.js |
| lossPreview | 7667 | 6 | — | 0120-giac-3.js |
| decParts | 7675 | 1 | — | 0120-giac-3.js |
| sigDigits | 7677 | 1 | — | 0120-giac-3.js |
| roundSig | 7679 | 1 | — | 0120-giac-3.js |
| decAgree | 7681 | 1 | — | 0120-giac-3.js |
| curPrecision | 7683 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7687 | 1 | — | 0120-giac-3.js |
| ansBack | 7703 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7721 | 1 | — | 0120-giac-3.js |
| bigGet | 7727 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7730 | 1 | — | 0120-giac-3.js |
| bigTried | 7731 | 1 | — | 0120-giac-3.js |
| hpGet | 7732 | 1 | — | 0120-giac-3.js |
| selUnc | 7736 | 5 | — | 0120-giac-3.js |
| lineUsable | 7742 | 1 | — | 0120-giac-3.js |
| refApprox | 7744 | 6 | — | 0120-giac-3.js |
| refineRefs | 7754 | 36 | — | 0120-giac-3.js |
| askExact | 7796 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7804 | 10 | — | 0120-giac-3.js |
| knowSure | 7816 | 26 | — | 0120-giac-3.js |
| sureRefs | 7843 | 1 | — | 0120-giac-3.js |
| lineAgain | 7849 | 1 | — | 0120-giac-3.js |
| ungrouped | 7850 | 1 | — | 0120-giac-3.js |
| bigExact | 7851 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7893 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7905 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7911 | 4 | — | 0120-giac-3.js |
| insertResult | 7916 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7954 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7963 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7965 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7971 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7972 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7980 | 1 | — | 0120-giac-3.js |
| renderHistory | 7988 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8027 | 4 | — | 0120-giac-3.js |
| drawOlder | 8031 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8046 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8050 | 12 | — | 0120-giac-3.js |
| historyItem | 8063 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8126 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8152 | 16 | — | 0120-giac-3.js |
| oneItems | 8174 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8175 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8176 | 11 | — | 0120-giac-3.js |
| oneLines | 8187 | 14 | — | 0120-giac-3.js |
| edgeFade | 8203 | 6 | — | 0120-giac-3.js |
| fadeSel | 8213 | 1 | — | 0120-giac-3.js |
| fadesIn | 8214 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8227 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8236 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8262 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8313 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8314 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8322 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8356 | 92 | — | 0120-giac-3.js |
| functionOfX | 8451 | 8 | — | 0120-giac-3.js |
| outerParens | 8460 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8479 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8538 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8548 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8558 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8571 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8575 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8587 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8589 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8602 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8605 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8625 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8631 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8632 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8639 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8669 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8670 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8674 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8692 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8810 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8857 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9043 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9105 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9137 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9158 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10272 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10286 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10289 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10295 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10296 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10313 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10317 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10318 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10330 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10340 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10402 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10442 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10571 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10613 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10620 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10621 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10633 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10634 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10635 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10636 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10642 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10668 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10676 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10742 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10784 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10793 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10802 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10811 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10821 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10835 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10851 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10856 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10868 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10869 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10871 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10874 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10880 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10892 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10893 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10895 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10904 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10919 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10930 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10931 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10948 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10964 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10979 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10993 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10994 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10996 | 41 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11042 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11060 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11068 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11089 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11090 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11101 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11114 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11148 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11162 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11316 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11325 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11343 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11352 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11373 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11379 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11400 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11406 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11416 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11431 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11463 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11468 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11507 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11536 | 17 | — | 0150-a-line-of-the.js |
| panel | 11555 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11600 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11669 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11677 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11698 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11703 | 14 | — | 0160-examples.js |
| runStarter | 11717 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11727 | 1 | — | 0160-examples.js |
| useExample | 11869 | 5 | — | 0160-examples.js |
| openExamples | 11874 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11908 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11943 | 7 | — | 0170-catalogs.js |
| catName | 11987 | 1 | — | 0170-catalogs.js |
| openCatalog | 12106 | 73 | — | 0170-catalogs.js |
| catalogRow | 12179 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12213 | 11 | — | 0170-catalogs.js |
| useItem | 12224 | 5 | — | 0170-catalogs.js |
| unitText | 12266 | 5 | — | 0170-catalogs.js |
| loadSugData | 12271 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12278 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12306 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12322 | 15 | — | 0170-catalogs.js |
| unitsIn | 12339 | 14 | — | 0170-catalogs.js |
| unitNote | 12353 | 1 | — | 0170-catalogs.js |
| conversionChips | 12388 | 13 | — | 0170-catalogs.js |
| nameChips | 12403 | 40 | — | 0170-catalogs.js |
| unitCategory | 12444 | 4 | — | 0170-catalogs.js |
| showSuggest | 12448 | 11 | — | 0170-catalogs.js |
| applySuggest | 12460 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12481 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12523 | 62 | — | 0170-catalogs.js |
| argContext | 12590 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12608 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12644 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12672 | 1 | — | 0180-plot.js |
| topParts | 12674 | 12 | — | 0180-plot.js |
| topEquals | 12687 | 9 | — | 0180-plot.js |
| lineItems | 12699 | 28 | — | 0180-plot.js |
| equal2dKey | 12731 | 1 | — | 0180-plot.js |
| equal2dFor | 12732 | 9 | — | 0180-plot.js |
| plotItems | 12741 | 7 | — | 0180-plot.js |
| itemDefines | 12751 | 1 | — | 0180-plot.js |
| boxKind | 12766 | 1 | — | 0180-plot.js |
| tRange | 12768 | 1 | — | 0180-plot.js |
| sampleCurve | 12770 | 27 | — | 0180-plot.js |
| marchCells | 12799 | 48 | — | 0180-plot.js |
| gridAxis | 12847 | 1 | — | 0180-plot.js |
| computeImplicit | 12849 | 50 | — | 0180-plot.js |
| implicitWindow | 12900 | 8 | — | 0180-plot.js |
| shownExpr | 12911 | 1 | — | 0180-plot.js |
| setItems | 12912 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12952 | 1 | — | 0190-sliders.js |
| sliderLetters | 12954 | 10 | — | 0190-sliders.js |
| withSliders | 12965 | 7 | — | 0190-sliders.js |
| sliderOf | 12975 | 9 | — | 0190-sliders.js |
| sliderSet | 12984 | 5 | — | 0190-sliders.js |
| sliderValues | 12989 | 5 | — | 0190-sliders.js |
| sliderShown | 12994 | 1 | — | 0190-sliders.js |
| sliderBox | 12997 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13125 | 22 | — | 0190-sliders.js |
| sliderGif | 13149 | 39 | — | 0190-sliders.js |
| frameWithBand | 13189 | 12 | — | 0190-sliders.js |
| closedCurve | 13203 | 6 | — | 0190-sliders.js |
| selfCrossings | 13215 | 35 | — | 0190-sliders.js |
| crossesItself | 13250 | 38 | — | 0190-sliders.js |
| overlapShare | 13291 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13327 | 1 | — | 0190-sliders.js |
| curveValue | 13328 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13344 | 23 | — | 0190-sliders.js |
| computeCurves | 13367 | 12 | — | 0190-sliders.js |
| curvesBox | 13380 | 8 | — | 0190-sliders.js |
| drawCurves | 13388 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13408 | 10 | — | 0190-sliders.js |
| openPlot | 13418 | 207 | — | 0190-sliders.js |
| openPlotWith | 13633 | 30 | — | 0190-sliders.js |
| askEngine | 13668 | 4 | — | 0190-sliders.js |
| askNumber | 13677 | 4 | — | 0190-sliders.js |
| askText | 13683 | 1 | — | 0190-sliders.js |
| withoutC | 13687 | 8 | — | 0190-sliders.js |
| applyPending | 13696 | 45 | — | 0190-sliders.js |
| compute | 13741 | 98 | — | 0190-sliders.js |
| autoView | 13839 | 50 | — | 0190-sliders.js |
| ctlRoom | 13890 | 4 | — | 0190-sliders.js |
| withoutRoom | 13895 | 5 | — | 0190-sliders.js |
| gifRoom | 13901 | 5 | — | 0190-sliders.js |
| niceStep | 13906 | 6 | — | 0190-sliders.js |
| engineNum | 13913 | 3 | — | 0190-sliders.js |
| fmt | 13917 | 7 | — | 0190-sliders.js |
| gridValues | 13926 | 8 | — | 0190-sliders.js |
| viewOk | 13935 | 4 | — | 0190-sliders.js |
| draw | 13939 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14050 | 27 | — | 0190-sliders.js |
| shortValue | 14079 | 10 | — | 0190-sliders.js |
| zoom | 14089 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14120 | 134 | — | 0190-sliders.js |
| showPoint | 14254 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14280 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14328 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14329 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14334 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14350 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14354 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14355 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14370 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14399 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14409 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14430 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14482 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14486 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14487 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14489 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14493 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14504 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14515 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14525 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14551 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14567 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14588 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14595 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14602 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14621 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14639 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14641 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14654 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14681 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14683 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14688 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14701 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14709 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14711 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14731 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14754 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14760 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14767 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14786 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14817 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14829 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14842 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14844 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14849 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14855 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14856 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14858 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14859 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14866 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14877 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14905 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14973 | 62 | — | 0230-area.js |
| syncAreaBox | 15036 | 8 | — | 0230-area.js |
| setAreaOpen | 15046 | 11 | — | 0230-area.js |
| revToggled | 15059 | 11 | — | 0230-area.js |
| revFailed | 15078 | 6 | — | 0230-area.js |
| revLit | 15084 | 1 | — | 0230-area.js |
| revTo3d | 15085 | 25 | — | 0230-area.js |
| revHint | 15112 | 13 | — | 0230-area.js |
| revReady | 15127 | 7 | — | 0230-area.js |
| buildShapes | 15138 | 27 | — | 0230-area.js |
| buildShapes2d | 15165 | 1 | — | 0230-area.js |
| drawShape2d | 15168 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15180 | 23 | — | 0230-area.js |
| areaG | 15203 | 1 | — | 0230-area.js |
| areaTyped | 15207 | 1 | — | 0230-area.js |
| areaPairChanged | 15208 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15280 | 16 | — | 0230-area.js |
| findCrossings | 15300 | 35 | — | 0230-area.js |
| crossingsOver | 15338 | 12 | — | 0230-area.js |
| niceNumber | 15352 | 14 | — | 0230-area.js |
| short | 15366 | 1 | — | 0230-area.js |
| numberPart | 15368 | 4 | — | 0230-area.js |
| splitRoots | 15373 | 8 | — | 0230-area.js |
| computeArea | 15384 | 11 | — | 0230-area.js |
| areaNotDrawn | 15396 | 10 | — | 0230-area.js |
| areaKey | 15407 | 4 | — | 0230-area.js |
| showAreaMode | 15411 | 7 | — | 0230-area.js |
| setAreaMode | 15418 | 11 | — | 0230-area.js |
| revealArea | 15430 | 9 | — | 0230-area.js |
| computeAreaOnly | 15440 | 75 | — | 0230-area.js |
| seriesY | 15517 | 11 | — | 0230-area.js |
| drawArea | 15528 | 88 | — | 0230-area.js |
| fmtK | 15617 | 5 | — | 0230-area.js |
| revState | 15623 | 4 | — | 0230-area.js |
| revUndoable | 15627 | 12 | — | 0230-area.js |
| revRestore | 15639 | 7 | — | 0230-area.js |
| revOpen | 15647 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15666 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15667 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15669 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15674 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15686 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15689 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15704 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15738 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15745 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15753 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15774 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15784 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15788 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15843 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15845 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15983 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16010 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16092 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16236 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16268 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16281 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16297 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16298 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16300 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16312 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16325 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16332 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16336 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16347 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16553 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16570 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16735 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16753 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16756 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16780 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16800 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16807 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16832 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16845 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16911 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17024 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17059 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17072 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17102 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17124 | 1 | — | 0260-volume.js |
| shapeTo3d | 17126 | 7 | — | 0260-volume.js |
| buildVolume3d | 17133 | 143 | — | 0260-volume.js |
| volumeAuto | 17278 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17290 | 6 | — | 0260-volume.js |
| drawSphere | 17298 | 26 | — | 0260-volume.js |
| clearVolume | 17325 | 8 | — | 0260-volume.js |
| setVolumeShade | 17335 | 15 | — | 0260-volume.js |
| solidNow | 17358 | 7 | — | 0260-volume.js |
| showSolidValues | 17365 | 17 | — | 0260-volume.js |
| solidRefresh | 17383 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17388 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17395 | 30 | — | 0260-volume.js |
| volumeSetup | 17426 | 10 | — | 0260-volume.js |
| realRegion | 17446 | 10 | — | 0260-volume.js |
| findRealRegion | 17456 | 58 | — | 0260-volume.js |
| signChanges | 17515 | 9 | — | 0260-volume.js |
| polar | 17524 | 1 | — | 0260-volume.js |
| regionExpr | 17527 | 6 | — | 0260-volume.js |
| regionNumeric | 17535 | 10 | — | 0260-volume.js |
| regionDigits | 17546 | 1 | — | 0260-volume.js |
| regionExact | 17552 | 1 | — | 0260-volume.js |
| regionIntegral | 17555 | 9 | — | 0260-volume.js |
| aboutValue | 17565 | 1 | — | 0260-volume.js |
| computeVolume | 17568 | 32 | — | 0260-volume.js |
| encOffer | 17603 | 9 | — | 0260-volume.js |
| computeSurface | 17614 | 64 | — | 0260-volume.js |
| encD | 17701 | 1 | — | 0260-volume.js |
| encGrid | 17703 | 5 | — | 0260-volume.js |
| encParts | 17709 | 22 | — | 0260-volume.js |
| encEdge | 17733 | 14 | — | 0260-volume.js |
| nearSimples | 17748 | 12 | — | 0260-volume.js |
| nearSimple | 17760 | 1 | — | 0260-volume.js |
| shiftSq | 17762 | 1 | — | 0260-volume.js |
| encValues | 17764 | 1 | — | 0260-volume.js |
| encRound | 17766 | 39 | — | 0260-volume.js |
| encRect | 17807 | 33 | — | 0260-volume.js |
| encSum | 17842 | 28 | — | 0260-volume.js |
| encNumeric | 17872 | 6 | — | 0260-volume.js |
| encText | 17879 | 12 | — | 0260-volume.js |
| encExpr | 17893 | 13 | — | 0260-volume.js |
| encIntegral | 17908 | 20 | — | 0260-volume.js |
| encRegion | 17931 | 34 | — | 0260-volume.js |
| computeEnclosed | 17966 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18056 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18057 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18070 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18082 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18103 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18105 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18205 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18278 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18295 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18295 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18297 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18304 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18319 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18327 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18333 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18367 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18377 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18389 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18473 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18479 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18488 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18560 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18562 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18571 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18596 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18627 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18693 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18713 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18726 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18737 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18738 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18744 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18794 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18795 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18801 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18825 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18834 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18865 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18872 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18875 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18882 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18900 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18904 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18928 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18935 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18940 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18941 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19125 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19138 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19188 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19196 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19212 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19246 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19264 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19265 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19272 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19278 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19290 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19295 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19310 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19329 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19350 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19400 | 10 | — | 0290-3d-plot-1.js |
| labText | 19411 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19414 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19415 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19426 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19441 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19446 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19465 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19480 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19509 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19511 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19513 | 1 | — | 0290-3d-plot-1.js |
| digits | 19515 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19525 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19529 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19536 | 29 | — | 0290-3d-plot-1.js |
| digText | 19566 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19575 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19577 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19579 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19583 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19595 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19675 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19684 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19700 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19707 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19880 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19907 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19936 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19957 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19969 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19982 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19995 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20053 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20056 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20085 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20163 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20194 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20235 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20280 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20287 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20293 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20302 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20307 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20313 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20314 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20315 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20319 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20320 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20321 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20329 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20381 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20405 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20462 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20492 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20523 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20547 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20554 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20609 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20616 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20827 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20846 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20889 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20892 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20893 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20895 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20899 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20905 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21020 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21069 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21089 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21224 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21237 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21294 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21415 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21580 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21623 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21823 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21844 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21846 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21857 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21876 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21907 | 1 | — | 0310-3d-plot-3.js |
| pp | 21909 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21912 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21919 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21929 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21936 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21974 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22014 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22022 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22029 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22059 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22061 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22068 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22085 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22099 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22174 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22289 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22359 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22388 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22441 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22466 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22525 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22537 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22789 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22793 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23576 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23589 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23610 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23641 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23861 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23862 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23864 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23873 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23874 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23876 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23879 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23880 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23886 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23897 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23898 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23911 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23944 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23958 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23978 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24001 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24025 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24046 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24061 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24081 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24107 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24117 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24141 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24154 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24180 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24717 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24723 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24725 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24744 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24802 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24806 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24812 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24820 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24832 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25036 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25039 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25042 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25043 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25044 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25070 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25077 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25089 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25098 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25118 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25141 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25147 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25151 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25170 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25208 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25252 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25286 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25288 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25289 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25295 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25297 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25309 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25322 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25334 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25345 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25364 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25377 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25399 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25406 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25418 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25423 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25468 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25496 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25511 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25548 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25616 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25836 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25861 | 14 | — | 0380-user-definitions.js |
| noteNames | 25876 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25892 | 27 | — | 0380-user-definitions.js |
| renameDef | 25923 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25932 | 1 | — | 0380-user-definitions.js |
| openDefs | 25933 | 147 | — | 0380-user-definitions.js |
| updateVarsBtn | 26081 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26089 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26108 | 9 | — | 0390-exchange-rates.js |
| openRates | 26117 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26151 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26161 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26162 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26171 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26182 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26192 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26236 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26257 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26269 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26282 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26295 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26296 | 28 | — | 0400-history-search-selection.js |
| selKey | 26329 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26330 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26354 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26379 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26387 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26416 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26424 | 12 | — | 0400-history-search-selection.js |
| selMore | 26436 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26509 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26514 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26526 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26527 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26543 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26552 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26577 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26602 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26616 | 7 | — | 0410-memory-keys.js |
| showMemory | 26623 | 9 | — | 0410-memory-keys.js |
| memOp | 26638 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26655 | 3 | — | 0410-memory-keys.js |
| memAdd | 26658 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26709 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26726 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26736 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26742 | 5 | — | 0420-what-is-new.js |
| closeNews | 26749 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26750 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26795 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26818 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26819 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26822 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26833 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26835 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26864 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26874 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26879 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26888 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26938 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26940 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26956 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26965 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26974 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26992 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27014 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27032 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27041 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27058 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27061 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27067 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27076 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27086 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27097 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27121 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27142 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27143 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27157 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27163 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27169 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27184 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27288 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27295 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27323 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27329 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27338 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27345 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27354 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27359 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27364 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27365 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27366 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27375 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27380 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27391 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27398 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27422 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27425 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27442 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27473 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27480 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27483 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27486 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27490 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27501 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27520 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27739 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27757 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27759 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27767 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27770 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27779 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27786 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27793 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27821 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27822 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27826 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27838 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27852 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27914 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27947 | 83 | — | 0440-everyday-calculations.js |
| splitExact | 28038 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28051 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28084 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28147 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28149 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28185 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28192 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28194 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28195 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28197 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28197 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28198 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28200 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28202 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28203 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28206 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28210 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28210 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28212 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28213 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28214 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28216 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28218 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28231 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28237 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28240 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28241 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28245 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28306 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28316 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28326 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28429 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28504 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28554 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28627 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28667 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28672 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28678 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28736 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28743 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28745 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28765 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28766 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28767 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28769 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28772 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28773 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28819 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28834 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28838 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28844 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28850 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28896 | 1 | — | 0450-conversion.js |
| fuelFrom | 28897 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28900 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28919 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28921 | 5 | — | 0460-statistics-1.js |
| statNum | 28927 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28942 | 5 | — | 0460-statistics-1.js |
| statVal | 28951 | 4 | — | 0460-statistics-1.js |
| statPlain | 28963 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28974 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28986 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28998 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29011 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29018 | 4 | — | 0460-statistics-1.js |
| statMedian | 29028 | 1 | — | 0460-statistics-1.js |
| statSum | 29032 | 5 | — | 0460-statistics-1.js |
| statOne | 29038 | 17 | — | 0460-statistics-1.js |
| allSame | 29058 | 1 | — | 0460-statistics-1.js |
| statLine | 29061 | 17 | — | 0460-statistics-1.js |
| statR2 | 29080 | 10 | — | 0460-statistics-1.js |
| statModels | 29091 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29210 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29220 | 14 | — | 0460-statistics-1.js |
| slipKey | 29262 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29264 | 155 | — | 0460-statistics-1.js |
| importDecode | 29434 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29451 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29472 | 7 | — | 0460-statistics-1.js |
| importParse | 29480 | 33 | — | 0460-statistics-1.js |
| importFailText | 29513 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29524 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29539 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29614 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29638 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29644 | 2 | — | 0460-statistics-1.js |
| noteWord | 29648 | 1 | — | 0460-statistics-1.js |
| noteUses | 29650 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29664 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30340 | 9 | — | 0460-statistics-1.js |
| DISTS | 30350 | 7 | — | 0460-statistics-1.js |
| distCheck | 30359 | 7 | — | 0460-statistics-1.js |
| distPdf | 30367 | 14 | — | 0460-statistics-1.js |
| distMoments | 30402 | 7 | — | 0470-statistics-2.js |
| distRange | 30409 | 8 | — | 0470-statistics-2.js |
| distExpr | 30423 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30440 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30483 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30511 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30527 | 8 | — | 0470-statistics-2.js |
| tickNum | 30535 | 1 | — | 0470-statistics-2.js |
| binStep | 30539 | 10 | — | 0470-statistics-2.js |
| statPoly | 30550 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30571 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30573 | 1 | — | 0470-statistics-2.js |
| statsNow | 30579 | 1 | — | 0470-statistics-2.js |
| statsWith | 30586 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30598 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30621 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30635 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31373 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31760 | 1 | — | 0480-tools-1.js |
| toolMatches | 31761 | 6 | — | 0480-tools-1.js |
| toolTexts | 31772 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31785 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31794 | 4 | — | 0480-tools-1.js |
| toolMoment | 31803 | 1 | — | 0480-tools-1.js |
| toolCopy | 31804 | 1 | — | 0480-tools-1.js |
| toolKeep | 31805 | 1 | — | 0480-tools-1.js |
| toolMemo | 31807 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31808 | 1 | — | 0480-tools-1.js |
| itApi | 31809 | 8 | — | 0480-tools-1.js |
| loadCAD | 31818 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31824 | 4 | — | 0480-tools-1.js |
| cadApi | 31828 | 12 | — | 0480-tools-1.js |
| openCAD | 31840 | 4 | — | 0480-tools-1.js |
| pickCad | 31846 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31871 | 8 | — | 0480-tools-1.js |
| cadArrived | 31879 | 26 | — | 0480-tools-1.js |
| loadAR | 31906 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31909 | 4 | — | 0480-tools-1.js |
| arApi | 31915 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31922 | 3 | — | 0480-tools-1.js |
| loadTech | 31928 | 4 | — | 0480-tools-1.js |
| jsonOf | 31932 | 1 | — | 0480-tools-1.js |
| techApi | 31933 | 23 | — | 0480-tools-1.js |
| openTech | 31956 | 3 | — | 0480-tools-1.js |
| addToolLine | 31961 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31975 | 1 | — | 0480-tools-1.js |
| itKindOf | 31980 | 15 | — | 0480-tools-1.js |
| itWork | 31995 | 4 | — | 0480-tools-1.js |
| itPreview | 32000 | 8 | — | 0480-tools-1.js |
| itCommit | 32009 | 8 | — | 0480-tools-1.js |
| updateItBand | 32020 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32036 | 3 | — | 0480-tools-1.js |
| useTool | 32039 | 11 | — | 0480-tools-1.js |
| toolRow | 32050 | 5 | — | 0480-tools-1.js |
| openTools | 32055 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32121 | 2 | — | 0480-tools-1.js |
| PV | 32124 | 23 | — | 0480-tools-1.js |
| PHYS | 32149 | 144 | — | 0480-tools-1.js |
| sigDigits | 32294 | 8 | — | 0480-tools-1.js |
| sigRound | 32304 | 13 | — | 0480-tools-1.js |
| unitShow | 32318 | 1 | — | 0480-tools-1.js |
| supNum | 32319 | 1 | — | 0480-tools-1.js |
| unitDim | 32322 | 8 | — | 0480-tools-1.js |
| physValue | 32332 | 14 | — | 0480-tools-1.js |
| physParse | 32347 | 6 | — | 0480-tools-1.js |
| physSolve | 32354 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32395 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32596 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32597 | 1 | — | 0480-tools-1.js |
| prRng | 32600 | 5 | — | 0480-tools-1.js |
| prGcd | 32605 | 1 | — | 0480-tools-1.js |
| prQ | 32606 | 1 | — | 0480-tools-1.js |
| prQtext | 32607 | 1 | — | 0480-tools-1.js |
| prPoly | 32610 | 9 | — | 0480-tools-1.js |
| prMake | 32620 | 75 | — | 0480-tools-1.js |
| prSteps | 32696 | 1 | — | 0480-tools-1.js |
| prAsk | 32697 | 6 | — | 0480-tools-1.js |
| prAnswer | 32704 | 8 | — | 0480-tools-1.js |
| prParts | 32713 | 7 | — | 0480-tools-1.js |
| prJudge | 32721 | 23 | — | 0480-tools-1.js |
| prHint | 32745 | 11 | — | 0480-tools-1.js |
| prRedo | 32756 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32757 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32758 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32762 | 2 | — | 0480-tools-1.js |
| prIsIT | 32764 | 1 | — | 0480-tools-1.js |
| prSub | 32765 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32766 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32767 | 76 | — | 0480-tools-1.js |
| prAskIT | 32843 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32869 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32881 | 18 | — | 0480-tools-1.js |
| prHintIT | 32900 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32928 | 32 | — | 0480-tools-1.js |
| itGoName | 33076 | 6 | — | 0490-tools-2.js |
| itGo | 33082 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33087 | 23 | — | 0490-tools-2.js |
| openITIndex | 33110 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33124 | 13 | — | 0490-tools-2.js |
| prPrint | 33137 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33147 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33257 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33341 | 1 | — | 0490-tools-2.js |
| cardOf | 33350 | 1 | — | 0490-tools-2.js |
| levelName | 33351 | 1 | — | 0490-tools-2.js |
| openLearn | 33352 | 30 | — | 0490-tools-2.js |
| cardGraph | 33383 | 34 | — | 0490-tools-2.js |
| cardExample | 33421 | 18 | — | 0490-tools-2.js |
| cardSection | 33439 | 1 | — | 0490-tools-2.js |
| symLearned | 33456 | 1 | — | 0490-tools-2.js |
| symDictInto | 33457 | 26 | — | 0490-tools-2.js |
| symExample | 33487 | 7 | — | 0490-tools-2.js |
| symSlider | 33495 | 25 | — | 0490-tools-2.js |
| openSymCard | 33521 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33548 | 33 | — | 0490-tools-2.js |
| openCard | 33582 | 34 | — | 0490-tools-2.js |
| autoArgs | 33617 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33627 | 27 | — | 0490-tools-2.js |
| keyWhere | 33658 | 8 | — | 0490-tools-2.js |
| howShown | 33666 | 1 | — | 0490-tools-2.js |
| howGo | 33667 | 1 | — | 0490-tools-2.js |
| howRow | 33668 | 9 | — | 0490-tools-2.js |
| cardForLine | 33678 | 24 | — | 0490-tools-2.js |
| cardKeys | 33703 | 1 | — | 0490-tools-2.js |
| cardHow | 33708 | 7 | — | 0490-tools-2.js |
| lsE | 33716 | 1 | — | 0490-tools-2.js |
| lsS | 33717 | 1 | — | 0490-tools-2.js |
| ownText | 33719 | 1 | — | 0490-tools-2.js |
| lessonFill | 33730 | 10 | — | 0490-tools-2.js |
| prHow | 33742 | 1 | — | 0490-tools-2.js |
| unitSheet | 33745 | 10 | — | 0490-tools-2.js |
| newestLine | 33758 | 1 | — | 0490-tools-2.js |
| openToolId | 33759 | 1 | — | 0490-tools-2.js |
| open3dTry | 33760 | 7 | — | 0490-tools-2.js |
| needLine | 33767 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33768 | 36 | — | 0490-tools-2.js |
| openAppCard | 33804 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33823 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33828 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33836 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33848 | 8 | — | 0500-lists.js |
| openLists | 33856 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33866 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33933 | 2 | — | 0510-result-actions.js |
| copyActs | 33935 | 1 | — | 0510-result-actions.js |
| valueSheet | 33936 | 6 | — | 0510-result-actions.js |
| resultSheet | 33950 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33963 | 7 | — | 0510-result-actions.js |
| keepResult | 33977 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34150 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34355 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34392 | 11 | — | 0520-settings.js |
| fitBar | 34409 | 8 | — | 0520-settings.js |
| fitEntry | 34427 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34443 | 10 | — | 0520-settings.js |
| precisionSheet | 34454 | 14 | — | 0520-settings.js |
| cycle | 34468 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34494 | 5 | — | 0530-about.js |
| shareApp | 34500 | 6 | — | 0530-about.js |
| sendFeedback | 34508 | 9 | — | 0530-about.js |
| openAbout | 34517 | 51 | — | 0530-about.js |
| loadLicenses | 34569 | 10 | — | 0530-about.js |
| openLicenses | 34579 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34609 | 1 | — | 0540-pro.js |
| proPrompt | 34615 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34652 | 5 | — | 0540-pro.js |
| openTerms | 34660 | 1 | — | 0540-pro.js |
| cautionLine | 34666 | 4 | — | 0540-pro.js |
| joinSentences | 34671 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34676 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34688 | 1 | — | 0540-pro.js |
| PRO_LINE | 34690 | 24 | — | 0540-pro.js |
| PRO_INFO | 34715 | 32 | — | 0540-pro.js |
| proFeatures | 34751 | 7 | — | 0540-pro.js |
| proIco | 34781 | 6 | — | 0540-pro.js |
| freeFeatures | 34788 | 6 | — | 0540-pro.js |
| openPro | 34794 | 7 | — | 0540-pro.js |
| proStrip | 34805 | 18 | — | 0540-pro.js |
| fillPro | 34823 | 78 | — | 0540-pro.js |
| buyPro | 34901 | 4 | — | 0540-pro.js |
| restorePro | 34905 | 5 | — | 0540-pro.js |
| proChanged | 34911 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34927 | 30 | — | 0550-export.js |
| plainNumber | 34962 | 4 | — | 0550-export.js |
| clearHistImport | 34974 | 4 | histImport | 0550-export.js |
| importHistory | 34978 | 6 | histImport | 0550-export.js |
| csvContext | 34999 | 6 | — | 0550-export.js |
| readContext | 35005 | 13 | — | 0550-export.js |
| mapSnapshot | 35018 | 1 | — | 0550-export.js |
| fitFormOk | 35023 | 1 | — | 0550-export.js |
| histArith | 35029 | 28 | — | 0550-export.js |
| histValueOk | 35057 | 1 | — | 0550-export.js |
| histDec | 35065 | 1 | — | 0550-export.js |
| histKindCell | 35073 | 1 | — | 0550-export.js |
| histValueCell | 35080 | 1 | — | 0550-export.js |
| histSolFits | 35083 | 9 | — | 0550-export.js |
| histValueFits | 35095 | 21 | — | 0550-export.js |
| histToolFromFile | 35120 | 15 | — | 0550-export.js |
| histKeyExpr | 35136 | 1 | — | 0550-export.js |
| histFromComma | 35138 | 7 | — | 0550-export.js |
| histFromFile | 35149 | 6 | — | 0550-export.js |
| histExprFromFile | 35158 | 4 | — | 0550-export.js |
| histMinute | 35164 | 1 | — | 0550-export.js |
| histFileSame | 35177 | 23 | — | 0550-export.js |
| histAnswerKey | 35203 | 6 | — | 0550-export.js |
| histSameLine | 35212 | 2 | — | 0550-export.js |
| renumberRead | 35218 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35233 | 6 | — | 0550-export.js |
| parseHistoryFile | 35240 | 91 | — | 0550-export.js |
| histCsvKey | 35356 | 1 | — | 0550-export.js |
| readHistoryFile | 35365 | 85 | histPinned | 0550-export.js |
| historyFileText | 35454 | 1 | — | 0550-export.js |
| exportHistory | 35457 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35488 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35493 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35501 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35511 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35517 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35526 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35544 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35574 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35597 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35604 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35639 | 7 | — | 0570-back-pause.js |
| resetKeys | 35650 | 5 | — | 0570-back-pause.js |
| resetSheet | 35655 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35680 | 12 | — | 0570-back-pause.js |
| undoReady | 35694 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35698 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35700 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35703 | 7 | — | 0570-back-pause.js |
| resetAll | 35710 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35740 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35749 | 23 | — | 0570-back-pause.js |
| defsOf | 35772 | 1 | — | 0570-back-pause.js |
| namesGone | 35774 | 10 | — | 0570-back-pause.js |
| putBackLater | 35787 | 7 | — | 0570-back-pause.js |
| lostSheet | 35796 | 10 | — | 0570-back-pause.js |
| resetUndo | 35806 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35867 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35876 | 4 | — | 0570-back-pause.js |
| plainObj | 35880 | 1 | — | 0570-back-pause.js |
| keptInner | 35882 | 1 | — | 0570-back-pause.js |
| nameOk | 35884 | 1 | — | 0570-back-pause.js |
| textOk | 35885 | 1 | — | 0570-back-pause.js |
| defVarOk | 35886 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35887 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35890 | 2 | — | 0570-back-pause.js |
| backupValue | 35893 | 57 | — | 0570-back-pause.js |
| backupCheck | 35953 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36002 | 4 | — | 0570-back-pause.js |
| utf8Size | 36027 | 10 | — | 0570-back-pause.js |
| megabytes | 36037 | 1 | — | 0570-back-pause.js |
| groupedInt | 36038 | 1 | — | 0570-back-pause.js |
| backupOver | 36040 | 35 | — | 0570-back-pause.js |
| backupData | 36076 | 24 | — | 0570-back-pause.js |
| backupExport | 36100 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36137 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36151 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36169 | 13 | — | 0570-back-pause.js |
| backupArrived | 36183 | 7 | — | 0570-back-pause.js |
| backupSheet | 36191 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36221 | 1 | — | 0570-back-pause.js |
| defineEach | 36223 | 12 | — | 0570-back-pause.js |
| backupApply | 36235 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36286 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36287 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36320 | 3 | — | 0580-boot.js |
| activeSkin | 36323 | 1 | — | 0580-boot.js |
| skinFace | 36325 | 6 | — | 0580-boot.js |
| openSettingAt | 36332 | 8 | — | 0580-boot.js |
| openThemes | 36341 | 5 | — | 0580-boot.js |
| closeSkinTip | 36351 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36352 | 21 | skinTip | 0580-boot.js |
| tellBars | 36376 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36386 | 7 | — | 0580-boot.js |
| addKeyHint | 36394 | 4 | — | 0580-boot.js |
| syncKeyHints | 36398 | 6 | — | 0580-boot.js |
| fitKeyHints | 36406 | 13 | — | 0580-boot.js |
| applyTheme | 36420 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36451 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36475 | 20 | — | 0580-boot.js |
| chooseLanguage | 36498 | 5 | — | 0580-boot.js |
| langAutoLabel | 36504 | 5 | — | 0580-boot.js |
| langAutoNote | 36509 | 1 | — | 0580-boot.js |
| setLanguage | 36510 | 25 | — | 0580-boot.js |
| boot | 36559 | 28 | — | 0580-boot.js |
| startupMark | 36592 | 8 | — | 0580-boot.js |
| startEngine | 36600 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
