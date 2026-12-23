# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,619、ページの関数の一番上の関数 1,599、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22797 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30605 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29634 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24183 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22541 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5135 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27492 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25611 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34114 | 205 | settings | 0520-settings.js |
| openPlot | 13429 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16347 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24828 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21627 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32363 | 193 | tools | 0480-tools-1.js |
| openWhole | 8864 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18941 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31343 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20620 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19707 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16570 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21419 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29234 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11196 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25920 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32117 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17135 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16092 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15846 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14131 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21093 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11358 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1649 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2640 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27726 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1523 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10619 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1656 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2146 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2381 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26093 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7998 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2605 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26221 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29507 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1653 | 46 | 2 | keepLine, releaseKept |
| histSel | 1631 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1658 | 7 | 2 | liveCell, liveCellOff |
| page | 1940 | 7 | 2 | setPage, settingsChanged |
| sugData | 12272 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36247 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1631 | 4 | 2 | closeNews, showNews |
| memory | 1633 | 4 | 2 | memAdd, memOp |
| fromBand | 1659 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 538 | 3 | 2 | ansAgain, ansBack |
| committing | 5112 | 3 | 2 | commit, commitWork |
| stopping | 5112 | 3 | 2 | commit, commitWork |
| skinTip | 36312 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1631 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1658 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1729 | 2 | 2 | autoFold, foldKeys |
| refitT | 713 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 794 | 1 | 2 | openSettings, saveSettings |
| livePending | 1657 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5112 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11731 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12272 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34934 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26936 | 4 | 1 | digitsMark |
| histReveal | 1662 | 3 | 1 | revealHistLine |
| pinch | 1789 | 3 | 1 | bindPinch |
| engineName | 34447 | 3 | 1 | startEngine |
| toastTimer | 345 | 2 | 1 | toast |
| ansFromPage | 548 | 2 | 1 | setAnsFromPage |
| liveRes | 1657 | 2 | 1 | showPreview |
| progEl | 2318 | 2 | 1 | progBand |
| previewTimer | 3203 | 2 | 1 | exprChanged |
| busyTimer | 5112 | 2 | 1 | commitWork |
| flashTimer | 5406 | 2 | 1 | flashRecorded |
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
| inputNotes | 3369 | 74 | — | 0090-elements-2.js |
| withNotes | 3444 | 10 | — | 0090-elements-2.js |
| previewFor | 3456 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3483 | 9 | — | 0090-elements-2.js |
| previewRefs | 3495 | 9 | — | 0090-elements-2.js |
| runPreview | 3504 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3540 | 16 | — | 0090-elements-2.js |
| shownText | 3557 | 6 | — | 0090-elements-2.js |
| displayResult | 3563 | 6 | — | 0090-elements-2.js |
| copyResultText | 3571 | 5 | — | 0090-elements-2.js |
| latexOf | 3579 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3613 | 20 | — | 0090-elements-2.js |
| ungroupText | 3635 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3641 | 4 | — | 0090-elements-2.js |
| resultText | 3645 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3656 | 40 | — | 0090-elements-2.js |
| supText | 3709 | 1 | — | 0090-elements-2.js |
| topApprox | 3711 | 13 | — | 0090-elements-2.js |
| resultLines | 3725 | 7 | — | 0090-elements-2.js |
| hasUnits | 3733 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3739 | 7 | — | 0090-elements-2.js |
| numberNodes | 3749 | 41 | — | 0090-elements-2.js |
| plainInto | 3791 | 14 | — | 0090-elements-2.js |
| groupText | 3811 | 14 | — | 0090-elements-2.js |
| mathWords | 3829 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3893 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3924 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3961 | 7 | — | 0090-elements-2.js |
| showResult | 3968 | 20 | — | 0090-elements-2.js |
| showReply | 3988 | 1 | — | 0090-elements-2.js |
| fitLines | 3991 | 27 | — | 0090-elements-2.js |
| isMathWord | 4021 | 1 | — | 0090-elements-2.js |
| mathResult | 4024 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4165 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4166 | 6 | — | 0090-elements-2.js |
| endsOpen | 4173 | 1 | — | 0090-elements-2.js |
| localMessage | 4174 | 13 | — | 0090-elements-2.js |
| sayable | 4195 | 1 | — | 0090-elements-2.js |
| POLE | 4196 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4197 | 1 | — | 0090-elements-2.js |
| typedCall | 4199 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4203 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4215 | 1 | — | 0100-giac-1.js |
| casKind | 4219 | 4 | — | 0100-giac-1.js |
| casUnsolved | 4224 | 7 | — | 0100-giac-1.js |
| typedDecimal | 4234 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4235 | 5 | — | 0100-giac-1.js |
| casAntiOdd | 4244 | 7 | — | 0100-giac-1.js |
| casHint | 4252 | 13 | — | 0100-giac-1.js |
| casLoad | 4268 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4272 | 9 | — | 0100-giac-1.js |
| casFailText | 4283 | 1 | — | 0100-giac-1.js |
| casPlain | 4290 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4291 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4296 | 6 | — | 0100-giac-1.js |
| casSame | 4304 | 5 | — | 0100-giac-1.js |
| casNum | 4325 | 6 | — | 0100-giac-1.js |
| casClose | 4333 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4338 | 1 | — | 0100-giac-1.js |
| listOf | 4339 | 1 | — | 0100-giac-1.js |
| casCheck | 4340 | 106 | — | 0100-giac-1.js |
| casBoolNum | 4447 | 5 | — | 0100-giac-1.js |
| casDefinite | 4457 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4509 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4539 | 21 | — | 0100-giac-1.js |
| topSplit | 4561 | 9 | — | 0100-giac-1.js |
| casAngled | 4576 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4582 | 12 | — | 0100-giac-1.js |
| casTry | 4594 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4729 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4748 | 67 | — | 0100-giac-1.js |
| topArgs | 4816 | 10 | — | 0100-giac-1.js |
| orderNote | 4830 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4833 | 1 | — | 0100-giac-1.js |
| engineForm | 4834 | 1 | — | 0100-giac-1.js |
| engineFormOld | 4835 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4836 | 44 | — | 0100-giac-1.js |
| exactAgain | 4891 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4902 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4939 | 15 | — | 0100-giac-1.js |
| quantityName | 4954 | 1 | — | 0100-giac-1.js |
| dimText | 4956 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4968 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4973 | 25 | — | 0100-giac-1.js |
| showPreview | 5006 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5018 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5019 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5020 | 36 | — | 0100-giac-1.js |
| inchHint | 5059 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5070 | 1 | — | 0100-giac-1.js |
| symbolNote | 5073 | 20 | — | 0100-giac-1.js |
| inchNote | 5093 | 11 | — | 0100-giac-1.js |
| cutMessage | 5105 | 6 | — | 0100-giac-1.js |
| commit | 5123 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5135 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5400 | 1 | — | 0100-giac-1.js |
| keptStale | 5401 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5403 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5407 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5414 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5458 | 19 | — | 0100-giac-1.js |
| releaseKept | 5479 | 31 | kept | 0100-giac-1.js |
| keptCut | 5516 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5564 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5588 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5598 | 16 | — | 0100-giac-1.js |
| definitionMade | 5614 | 28 | — | 0100-giac-1.js |
| setInput | 5642 | 8 | — | 0100-giac-1.js |
| hasAns | 5656 | 1 | — | 0110-giac-2.js |
| ansResolved | 5657 | 13 | — | 0110-giac-2.js |
| ansAgain | 5675 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5699 | 7 | — | 0110-giac-2.js |
| announce | 5730 | 7 | — | 0110-giac-2.js |
| formBoxes | 5763 | 1 | — | 0110-giac-2.js |
| cfRow | 5765 | 1 | — | 0110-giac-2.js |
| cfCol | 5766 | 1 | — | 0110-giac-2.js |
| cfOp | 5767 | 1 | — | 0110-giac-2.js |
| cfBig | 5768 | 1 | — | 0110-giac-2.js |
| cfT | 5769 | 1 | — | 0110-giac-2.js |
| cfLbl | 5770 | 1 | — | 0110-giac-2.js |
| textWidth | 5870 | 1 | — | 0110-giac-2.js |
| cfTeX | 5872 | 1 | — | 0110-giac-2.js |
| renderTeX | 5873 | 4 | — | 0110-giac-2.js |
| scanBox | 5881 | 11 | — | 0110-giac-2.js |
| boxText | 5893 | 5 | — | 0110-giac-2.js |
| isName | 5898 | 1 | — | 0110-giac-2.js |
| asUnknown | 5901 | 5 | — | 0110-giac-2.js |
| formUnknown | 5909 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5911 | 9 | — | 0110-giac-2.js |
| formVar | 5921 | 5 | — | 0110-giac-2.js |
| formValue | 5926 | 10 | — | 0110-giac-2.js |
| eqNames | 5937 | 4 | — | 0110-giac-2.js |
| countEq | 5941 | 1 | — | 0110-giac-2.js |
| formProblems | 5943 | 36 | — | 0110-giac-2.js |
| formMissing | 5980 | 9 | — | 0110-giac-2.js |
| openForm | 5990 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6113 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6175 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6199 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6249 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6253 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6288 | 7 | — | 0110-giac-2.js |
| showCellPos | 6295 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6300 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6328 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6338 | 1 | — | 0110-giac-2.js |
| buildEquations | 6339 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6373 | 2 | — | 0110-giac-2.js |
| removeEquation | 6375 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6386 | 6 | — | 0110-giac-2.js |
| eqSide | 6393 | 5 | — | 0110-giac-2.js |
| solveExpr | 6398 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6412 | 4 | — | 0110-giac-2.js |
| closeForm | 6416 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6428 | 4 | — | 0110-giac-2.js |
| focusBox | 6435 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6444 | 11 | — | 0110-giac-2.js |
| formEnter | 6458 | 17 | — | 0110-giac-2.js |
| formChanged | 6475 | 67 | — | 0110-giac-2.js |
| revealResult | 6546 | 14 | — | 0110-giac-2.js |
| formInsert | 6561 | 17 | — | 0110-giac-2.js |
| formCalculate | 6578 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6611 | 8 | — | 0110-giac-2.js |
| formRestore | 6619 | 8 | — | 0110-giac-2.js |
| formRemember | 6628 | 19 | — | 0110-giac-2.js |
| keepDraft | 6650 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6655 | 5 | — | 0110-giac-2.js |
| formStep | 6661 | 14 | — | 0110-giac-2.js |
| formClear | 6675 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6686 | 23 | — | 0110-giac-2.js |
| matrixCells | 6710 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6720 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6733 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6750 | 11 | — | 0110-giac-2.js |
| pasteValue | 6763 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6771 | 10 | — | 0110-giac-2.js |
| pastedValues | 6782 | 12 | — | 0110-giac-2.js |
| pasteText | 6796 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6802 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6869 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6878 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6907 | 27 | — | 0110-giac-2.js |
| parseBlock | 6934 | 17 | — | 0110-giac-2.js |
| formPaste | 6951 | 42 | — | 0110-giac-2.js |
| splitTop | 6995 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7006 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7049 | 8 | — | 0110-giac-2.js |
| hasX | 7063 | 1 | — | 0110-giac-2.js |
| r6 | 7064 | 1 | — | 0110-giac-2.js |
| eqVars | 7065 | 4 | — | 0110-giac-2.js |
| formGraphable | 7069 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7089 | 11 | — | 0110-giac-2.js |
| around | 7100 | 1 | — | 0110-giac-2.js |
| pairText | 7101 | 1 | — | 0110-giac-2.js |
| formGraph | 7102 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7186 | 11 | — | 0120-giac-3.js |
| plotSystem | 7198 | 15 | — | 0120-giac-3.js |
| matrixRows | 7224 | 15 | — | 0120-giac-3.js |
| graphRoute | 7239 | 32 | — | 0120-giac-3.js |
| graphOf | 7271 | 23 | — | 0120-giac-3.js |
| graphLabel | 7295 | 2 | — | 0120-giac-3.js |
| plottable | 7302 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7311 | 1 | — | 0120-giac-3.js |
| beforeClose | 7313 | 4 | — | 0120-giac-3.js |
| selectBox | 7319 | 17 | — | 0120-giac-3.js |
| firstPart | 7338 | 5 | — | 0120-giac-3.js |
| referenceParts | 7356 | 1 | — | 0120-giac-3.js |
| referenceText | 7357 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7358 | 1 | — | 0120-giac-3.js |
| lineRefs | 7360 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7361 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7383 | 16 | — | 0120-giac-3.js |
| rowValue | 7429 | 7 | — | 0120-giac-3.js |
| insertText | 7439 | 7 | — | 0120-giac-3.js |
| wrapValue | 7446 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7460 | 7 | — | 0120-giac-3.js |
| roundHowText | 7468 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7474 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7499 | 4 | — | 0120-giac-3.js |
| halfUlp | 7504 | 6 | — | 0120-giac-3.js |
| keptValue | 7517 | 7 | — | 0120-giac-3.js |
| applyUnc | 7526 | 10 | — | 0120-giac-3.js |
| settlePM | 7540 | 1 | — | 0120-giac-3.js |
| settleUnc | 7545 | 21 | — | 0120-giac-3.js |
| pmRight | 7584 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7585 | 1 | — | 0120-giac-3.js |
| lossKind | 7586 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7601 | 1 | — | 0120-giac-3.js |
| lossFound | 7604 | 17 | — | 0120-giac-3.js |
| settleLoss | 7623 | 31 | — | 0120-giac-3.js |
| lossPreview | 7656 | 6 | — | 0120-giac-3.js |
| decParts | 7664 | 6 | — | 0120-giac-3.js |
| sigDigits | 7671 | 1 | — | 0120-giac-3.js |
| roundSig | 7673 | 12 | — | 0120-giac-3.js |
| decAgree | 7686 | 7 | — | 0120-giac-3.js |
| curPrecision | 7694 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7698 | 1 | — | 0120-giac-3.js |
| ansBack | 7714 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7732 | 1 | — | 0120-giac-3.js |
| bigGet | 7738 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7741 | 1 | — | 0120-giac-3.js |
| bigTried | 7742 | 1 | — | 0120-giac-3.js |
| hpGet | 7743 | 1 | — | 0120-giac-3.js |
| selUnc | 7747 | 5 | — | 0120-giac-3.js |
| lineUsable | 7753 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7755 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7759 | 5 | — | 0120-giac-3.js |
| refApprox | 7765 | 12 | — | 0120-giac-3.js |
| refineRefs | 7781 | 31 | — | 0120-giac-3.js |
| askExact | 7818 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7825 | 10 | — | 0120-giac-3.js |
| knowSure | 7837 | 17 | — | 0120-giac-3.js |
| sureRefs | 7855 | 1 | — | 0120-giac-3.js |
| lineAgain | 7861 | 1 | — | 0120-giac-3.js |
| bigExact | 7862 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7904 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7916 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7922 | 4 | — | 0120-giac-3.js |
| insertResult | 7927 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7965 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7974 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7976 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7982 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7983 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7991 | 1 | — | 0120-giac-3.js |
| renderHistory | 7999 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8038 | 4 | — | 0120-giac-3.js |
| drawOlder | 8042 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8057 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8061 | 12 | — | 0120-giac-3.js |
| historyItem | 8074 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8137 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8163 | 16 | — | 0120-giac-3.js |
| oneItems | 8185 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8186 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8187 | 11 | — | 0120-giac-3.js |
| oneLines | 8198 | 14 | — | 0120-giac-3.js |
| edgeFade | 8214 | 6 | — | 0120-giac-3.js |
| fadeSel | 8224 | 1 | — | 0120-giac-3.js |
| fadesIn | 8225 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8238 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8247 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8273 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8324 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8325 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8333 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8367 | 92 | — | 0120-giac-3.js |
| functionOfX | 8462 | 8 | — | 0120-giac-3.js |
| outerParens | 8471 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8490 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8549 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8559 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8569 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8582 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8586 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8598 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8611 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8614 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8634 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8640 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8641 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8648 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8677 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8678 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8682 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8702 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8817 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8864 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9053 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9118 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9150 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9171 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10283 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10295 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10318 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10321 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10327 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10328 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10345 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10349 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10350 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10362 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10373 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10435 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10474 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10603 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10645 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10652 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10653 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10666 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10667 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10668 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10674 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10700 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10708 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10774 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10816 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10825 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10834 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10843 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10853 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10867 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10883 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10888 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10900 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10901 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10903 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10906 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10913 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10925 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10926 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10928 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10937 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10952 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10963 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10964 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10981 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10997 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11012 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11026 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11027 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11029 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11076 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11094 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11102 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11123 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11124 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11135 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11148 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11182 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11196 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11350 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11359 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11377 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11386 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11407 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11413 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11434 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11440 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11450 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11465 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11497 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11502 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11541 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11570 | 17 | — | 0150-a-line-of-the.js |
| panel | 11589 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11634 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11703 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11711 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11732 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11737 | 14 | — | 0160-examples.js |
| runStarter | 11751 | 6 | nextOpts | 0160-examples.js |
| useExample | 11901 | 5 | — | 0160-examples.js |
| openExamples | 11906 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11940 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11975 | 7 | — | 0170-catalogs.js |
| catName | 12019 | 1 | — | 0170-catalogs.js |
| openCatalog | 12138 | 73 | — | 0170-catalogs.js |
| catalogRow | 12211 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12245 | 11 | — | 0170-catalogs.js |
| useItem | 12256 | 5 | — | 0170-catalogs.js |
| unitText | 12298 | 5 | — | 0170-catalogs.js |
| loadSugData | 12303 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12310 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12338 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12354 | 15 | — | 0170-catalogs.js |
| unitsIn | 12371 | 14 | — | 0170-catalogs.js |
| unitNote | 12385 | 1 | — | 0170-catalogs.js |
| conversionChips | 12401 | 13 | — | 0170-catalogs.js |
| nameChips | 12416 | 40 | — | 0170-catalogs.js |
| unitCategory | 12457 | 4 | — | 0170-catalogs.js |
| showSuggest | 12461 | 11 | — | 0170-catalogs.js |
| applySuggest | 12473 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12494 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12536 | 62 | — | 0170-catalogs.js |
| argContext | 12603 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12621 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12657 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12685 | 1 | — | 0180-plot.js |
| topParts | 12687 | 12 | — | 0180-plot.js |
| topEquals | 12700 | 9 | — | 0180-plot.js |
| lineItems | 12712 | 28 | — | 0180-plot.js |
| equal2dKey | 12744 | 1 | — | 0180-plot.js |
| equal2dFor | 12745 | 9 | — | 0180-plot.js |
| plotItems | 12754 | 7 | — | 0180-plot.js |
| itemDefines | 12764 | 1 | — | 0180-plot.js |
| boxKind | 12778 | 1 | — | 0180-plot.js |
| tRange | 12780 | 1 | — | 0180-plot.js |
| sampleCurve | 12782 | 27 | — | 0180-plot.js |
| marchCells | 12811 | 48 | — | 0180-plot.js |
| gridAxis | 12859 | 1 | — | 0180-plot.js |
| computeImplicit | 12861 | 50 | — | 0180-plot.js |
| implicitWindow | 12912 | 8 | — | 0180-plot.js |
| shownExpr | 12923 | 1 | — | 0180-plot.js |
| setItems | 12924 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12965 | 1 | — | 0190-sliders.js |
| sliderLetters | 12967 | 13 | — | 0190-sliders.js |
| withSliders | 12981 | 4 | — | 0190-sliders.js |
| sliderOf | 12988 | 9 | — | 0190-sliders.js |
| sliderSet | 12997 | 5 | — | 0190-sliders.js |
| sliderValues | 13002 | 5 | — | 0190-sliders.js |
| sliderShown | 13007 | 1 | — | 0190-sliders.js |
| sliderBox | 13010 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13136 | 22 | — | 0190-sliders.js |
| sliderGif | 13160 | 39 | — | 0190-sliders.js |
| frameWithBand | 13200 | 12 | — | 0190-sliders.js |
| closedCurve | 13214 | 6 | — | 0190-sliders.js |
| selfCrossings | 13226 | 35 | — | 0190-sliders.js |
| crossesItself | 13261 | 38 | — | 0190-sliders.js |
| overlapShare | 13302 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13338 | 1 | — | 0190-sliders.js |
| curveValue | 13339 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13355 | 23 | — | 0190-sliders.js |
| computeCurves | 13378 | 12 | — | 0190-sliders.js |
| curvesBox | 13391 | 8 | — | 0190-sliders.js |
| drawCurves | 13399 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13419 | 10 | — | 0190-sliders.js |
| openPlot | 13429 | 204 | — | 0190-sliders.js |
| openPlotWith | 13641 | 30 | — | 0190-sliders.js |
| askEngine | 13677 | 4 | — | 0190-sliders.js |
| numValue | 13685 | 5 | — | 0190-sliders.js |
| exactText | 13691 | 4 | — | 0190-sliders.js |
| withoutC | 13698 | 8 | — | 0190-sliders.js |
| applyPending | 13707 | 45 | — | 0190-sliders.js |
| compute | 13752 | 98 | — | 0190-sliders.js |
| autoView | 13850 | 50 | — | 0190-sliders.js |
| ctlRoom | 13901 | 4 | — | 0190-sliders.js |
| withoutRoom | 13906 | 5 | — | 0190-sliders.js |
| gifRoom | 13912 | 5 | — | 0190-sliders.js |
| niceStep | 13917 | 6 | — | 0190-sliders.js |
| engineNum | 13924 | 3 | — | 0190-sliders.js |
| fmt | 13928 | 7 | — | 0190-sliders.js |
| gridValues | 13937 | 8 | — | 0190-sliders.js |
| viewOk | 13946 | 4 | — | 0190-sliders.js |
| draw | 13950 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14061 | 27 | — | 0190-sliders.js |
| shortValue | 14090 | 10 | — | 0190-sliders.js |
| zoom | 14100 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14131 | 134 | — | 0190-sliders.js |
| showPoint | 14265 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14291 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14339 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14340 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14345 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14361 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14365 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14366 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14381 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14410 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14420 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14441 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14493 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14497 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14498 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14500 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14504 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14515 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14526 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14537 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14562 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14577 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14598 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14605 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14612 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14631 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14649 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14651 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14664 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14691 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14693 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14698 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14711 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14719 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14721 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14740 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14763 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14769 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14777 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14796 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14827 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14839 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14852 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14854 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14859 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14865 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14866 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14868 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14869 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14876 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14894 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14921 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14989 | 62 | — | 0230-area.js |
| syncAreaBox | 15052 | 8 | — | 0230-area.js |
| setAreaOpen | 15062 | 11 | — | 0230-area.js |
| revToggled | 15075 | 11 | — | 0230-area.js |
| revFailed | 15094 | 6 | — | 0230-area.js |
| revLit | 15100 | 1 | — | 0230-area.js |
| revTo3d | 15101 | 25 | — | 0230-area.js |
| revHint | 15128 | 13 | — | 0230-area.js |
| revReady | 15143 | 7 | — | 0230-area.js |
| buildShapes | 15154 | 27 | — | 0230-area.js |
| buildShapes2d | 15181 | 1 | — | 0230-area.js |
| drawShape2d | 15184 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15195 | 23 | — | 0230-area.js |
| areaG | 15218 | 1 | — | 0230-area.js |
| areaTyped | 15222 | 1 | — | 0230-area.js |
| areaPairChanged | 15223 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15295 | 16 | — | 0230-area.js |
| findCrossings | 15315 | 34 | — | 0230-area.js |
| crossingsOver | 15352 | 12 | — | 0230-area.js |
| niceNumber | 15366 | 14 | — | 0230-area.js |
| short | 15380 | 1 | — | 0230-area.js |
| numberPart | 15382 | 4 | — | 0230-area.js |
| splitRoots | 15387 | 8 | — | 0230-area.js |
| computeArea | 15398 | 11 | — | 0230-area.js |
| areaKey | 15410 | 4 | — | 0230-area.js |
| showAreaMode | 15414 | 7 | — | 0230-area.js |
| setAreaMode | 15421 | 11 | — | 0230-area.js |
| revealArea | 15433 | 9 | — | 0230-area.js |
| computeAreaOnly | 15443 | 75 | — | 0230-area.js |
| seriesY | 15520 | 11 | — | 0230-area.js |
| drawArea | 15531 | 88 | — | 0230-area.js |
| fmtK | 15620 | 5 | — | 0230-area.js |
| revState | 15626 | 4 | — | 0230-area.js |
| revUndoable | 15630 | 12 | — | 0230-area.js |
| revRestore | 15642 | 7 | — | 0230-area.js |
| revOpen | 15650 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15669 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15670 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15672 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15677 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15689 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15692 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15706 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15740 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15747 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15755 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15775 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15785 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15789 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15844 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15846 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15984 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16011 | 78 | — | 0240-solids-of-revolution.js |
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
| computeCurveSolid | 16570 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16736 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16754 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16757 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16781 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16801 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16808 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16833 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16846 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16912 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17026 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17061 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17074 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17104 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17126 | 1 | — | 0260-volume.js |
| shapeTo3d | 17128 | 7 | — | 0260-volume.js |
| buildVolume3d | 17135 | 143 | — | 0260-volume.js |
| volumeAuto | 17280 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17292 | 6 | — | 0260-volume.js |
| drawSphere | 17300 | 25 | — | 0260-volume.js |
| clearVolume | 17326 | 8 | — | 0260-volume.js |
| setVolumeShade | 17336 | 15 | — | 0260-volume.js |
| solidNow | 17359 | 7 | — | 0260-volume.js |
| showSolidValues | 17366 | 17 | — | 0260-volume.js |
| solidRefresh | 17384 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17389 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17396 | 30 | — | 0260-volume.js |
| volumeSetup | 17427 | 10 | — | 0260-volume.js |
| realRegion | 17447 | 10 | — | 0260-volume.js |
| findRealRegion | 17457 | 58 | — | 0260-volume.js |
| signChanges | 17516 | 9 | — | 0260-volume.js |
| polar | 17525 | 1 | — | 0260-volume.js |
| regionExpr | 17528 | 6 | — | 0260-volume.js |
| regionNumeric | 17536 | 10 | — | 0260-volume.js |
| regionDigits | 17547 | 1 | — | 0260-volume.js |
| regionExact | 17553 | 1 | — | 0260-volume.js |
| regionIntegral | 17556 | 9 | — | 0260-volume.js |
| aboutValue | 17566 | 1 | — | 0260-volume.js |
| computeVolume | 17569 | 32 | — | 0260-volume.js |
| encOffer | 17604 | 9 | — | 0260-volume.js |
| computeSurface | 17615 | 64 | — | 0260-volume.js |
| encD | 17702 | 1 | — | 0260-volume.js |
| encGrid | 17704 | 5 | — | 0260-volume.js |
| encParts | 17710 | 22 | — | 0260-volume.js |
| encEdge | 17734 | 14 | — | 0260-volume.js |
| nearSimples | 17749 | 12 | — | 0260-volume.js |
| nearSimple | 17761 | 1 | — | 0260-volume.js |
| shiftSq | 17763 | 1 | — | 0260-volume.js |
| encValues | 17765 | 1 | — | 0260-volume.js |
| encRound | 17767 | 39 | — | 0260-volume.js |
| encRect | 17808 | 33 | — | 0260-volume.js |
| encSum | 17843 | 28 | — | 0260-volume.js |
| encNumeric | 17873 | 6 | — | 0260-volume.js |
| encText | 17880 | 12 | — | 0260-volume.js |
| encExpr | 17894 | 13 | — | 0260-volume.js |
| encIntegral | 17909 | 20 | — | 0260-volume.js |
| encRegion | 17932 | 34 | — | 0260-volume.js |
| computeEnclosed | 17967 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18057 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18058 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18071 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18083 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18104 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18106 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18205 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18277 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18294 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18294 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18296 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18303 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18318 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18326 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18332 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18366 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18376 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18388 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18472 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18478 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18487 | 12 | — | 0270-regions-given-by-formulas.js |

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
| refineClips | 19995 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20055 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20058 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20087 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20165 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20196 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20238 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20284 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20291 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20297 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20306 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20311 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20317 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20318 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20319 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20323 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20324 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20325 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20333 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20385 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20409 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20466 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20496 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20527 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20551 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20558 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20613 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20620 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20831 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20850 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20893 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20896 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20897 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20899 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20903 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20909 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21024 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21073 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21093 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21228 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21241 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21298 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21419 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21584 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21627 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21827 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21848 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21850 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21861 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21880 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21911 | 1 | — | 0310-3d-plot-3.js |
| pp | 21913 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21916 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21923 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21933 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21940 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21978 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22018 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22026 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22033 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22063 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22065 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22072 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22089 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22103 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22178 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22293 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22363 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22392 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22445 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22470 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22529 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22541 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22793 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22797 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23580 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23593 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23614 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23645 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23865 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23866 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23868 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23877 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23878 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23880 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23883 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23884 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23890 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23901 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23902 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23915 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23948 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23962 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23982 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24005 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24029 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24050 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24065 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24085 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24111 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24121 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24144 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24157 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24183 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24713 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24719 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24721 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24740 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24798 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24802 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24808 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24816 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24828 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25031 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25034 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25037 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25038 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25039 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25065 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25072 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25084 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25093 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25113 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25136 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25142 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25146 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25165 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25203 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25247 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25281 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25283 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25284 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25290 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25292 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25304 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25317 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25329 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25340 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25359 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25372 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25394 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25401 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25413 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25418 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25463 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25491 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25506 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25543 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25611 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25824 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25849 | 14 | — | 0380-user-definitions.js |
| noteNames | 25864 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25880 | 26 | — | 0380-user-definitions.js |
| renameDef | 25910 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25919 | 1 | — | 0380-user-definitions.js |
| openDefs | 25920 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26067 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26075 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26094 | 9 | — | 0390-exchange-rates.js |
| openRates | 26103 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26137 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26147 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26148 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26157 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26168 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26178 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26222 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26243 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26255 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26268 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26281 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26282 | 28 | — | 0400-history-search-selection.js |
| selKey | 26315 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26316 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26340 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26365 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26373 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26401 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26409 | 12 | — | 0400-history-search-selection.js |
| selMore | 26421 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26494 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26499 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26511 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26512 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26528 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26537 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26562 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26587 | 12 | — | 0410-memory-keys.js |
| showMemory | 26599 | 6 | — | 0410-memory-keys.js |
| memOp | 26611 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26628 | 3 | — | 0410-memory-keys.js |
| memAdd | 26631 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26681 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26698 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26708 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26714 | 5 | — | 0420-what-is-new.js |
| closeNews | 26721 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26722 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26767 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26790 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26791 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26794 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26805 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26807 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26836 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26846 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26851 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26860 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26910 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26912 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26928 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26937 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26946 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26964 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26986 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27004 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27013 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27030 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27033 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27039 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27048 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27058 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27069 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27093 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27114 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27115 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27129 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27135 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27141 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27156 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27260 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27267 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27295 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27301 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27310 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27317 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27326 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27331 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27336 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27337 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27338 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27347 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27352 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27363 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27370 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27394 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27397 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27414 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27445 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27452 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27455 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27458 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27462 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27473 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27492 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27711 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27729 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27731 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27739 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27742 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27751 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27758 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27765 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27793 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27794 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27798 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27810 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27824 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27886 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27919 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28008 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28021 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28054 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28117 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28119 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28155 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28162 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28164 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28165 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28167 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28167 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28168 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28170 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28172 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28173 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28176 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28180 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28180 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28182 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28183 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28184 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28186 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28188 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28201 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28207 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28210 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28211 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28215 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28276 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28286 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28296 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28399 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28474 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28524 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28597 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28637 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28642 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28648 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28706 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28713 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28715 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28735 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28736 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28737 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28739 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28742 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28743 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28789 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28804 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28808 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28814 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28820 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28866 | 1 | — | 0450-conversion.js |
| fuelFrom | 28867 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28870 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28889 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28891 | 5 | — | 0460-statistics-1.js |
| statNum | 28897 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28912 | 5 | — | 0460-statistics-1.js |
| statVal | 28921 | 4 | — | 0460-statistics-1.js |
| statPlain | 28933 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28944 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28956 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28968 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28981 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28988 | 4 | — | 0460-statistics-1.js |
| statMedian | 28998 | 1 | — | 0460-statistics-1.js |
| statSum | 29002 | 5 | — | 0460-statistics-1.js |
| statOne | 29008 | 17 | — | 0460-statistics-1.js |
| allSame | 29028 | 1 | — | 0460-statistics-1.js |
| statLine | 29031 | 17 | — | 0460-statistics-1.js |
| statR2 | 29050 | 10 | — | 0460-statistics-1.js |
| statModels | 29061 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29180 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29190 | 14 | — | 0460-statistics-1.js |
| slipKey | 29232 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29234 | 155 | — | 0460-statistics-1.js |
| importDecode | 29404 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29421 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29442 | 7 | — | 0460-statistics-1.js |
| importParse | 29450 | 33 | — | 0460-statistics-1.js |
| importFailText | 29483 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29494 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29509 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29584 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29608 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29614 | 2 | — | 0460-statistics-1.js |
| noteWord | 29618 | 1 | — | 0460-statistics-1.js |
| noteUses | 29620 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29634 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30310 | 9 | — | 0460-statistics-1.js |
| DISTS | 30320 | 7 | — | 0460-statistics-1.js |
| distCheck | 30329 | 7 | — | 0460-statistics-1.js |
| distPdf | 30337 | 14 | — | 0460-statistics-1.js |
| distMoments | 30372 | 7 | — | 0470-statistics-2.js |
| distRange | 30379 | 8 | — | 0470-statistics-2.js |
| distExpr | 30393 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30410 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30453 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30481 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30497 | 8 | — | 0470-statistics-2.js |
| tickNum | 30505 | 1 | — | 0470-statistics-2.js |
| binStep | 30509 | 10 | — | 0470-statistics-2.js |
| statPoly | 30520 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30541 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30543 | 1 | — | 0470-statistics-2.js |
| statsNow | 30549 | 1 | — | 0470-statistics-2.js |
| statsWith | 30556 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30568 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30591 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30605 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31343 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31728 | 1 | — | 0480-tools-1.js |
| toolMatches | 31729 | 6 | — | 0480-tools-1.js |
| toolTexts | 31740 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31753 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31762 | 4 | — | 0480-tools-1.js |
| toolMoment | 31771 | 1 | — | 0480-tools-1.js |
| toolCopy | 31772 | 1 | — | 0480-tools-1.js |
| toolKeep | 31773 | 1 | — | 0480-tools-1.js |
| toolMemo | 31775 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31776 | 1 | — | 0480-tools-1.js |
| itApi | 31777 | 8 | — | 0480-tools-1.js |
| loadCAD | 31786 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31792 | 4 | — | 0480-tools-1.js |
| cadApi | 31796 | 12 | — | 0480-tools-1.js |
| openCAD | 31808 | 4 | — | 0480-tools-1.js |
| pickCad | 31814 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31839 | 8 | — | 0480-tools-1.js |
| cadArrived | 31847 | 26 | — | 0480-tools-1.js |
| loadAR | 31874 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31877 | 4 | — | 0480-tools-1.js |
| arApi | 31883 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31890 | 3 | — | 0480-tools-1.js |
| loadTech | 31896 | 4 | — | 0480-tools-1.js |
| jsonOf | 31900 | 1 | — | 0480-tools-1.js |
| techApi | 31901 | 23 | — | 0480-tools-1.js |
| openTech | 31924 | 3 | — | 0480-tools-1.js |
| addToolLine | 31929 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31943 | 1 | — | 0480-tools-1.js |
| itKindOf | 31948 | 15 | — | 0480-tools-1.js |
| itWork | 31963 | 4 | — | 0480-tools-1.js |
| itPreview | 31968 | 8 | — | 0480-tools-1.js |
| itCommit | 31977 | 8 | — | 0480-tools-1.js |
| updateItBand | 31988 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32004 | 3 | — | 0480-tools-1.js |
| useTool | 32007 | 11 | — | 0480-tools-1.js |
| toolRow | 32018 | 5 | — | 0480-tools-1.js |
| openTools | 32023 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32089 | 2 | — | 0480-tools-1.js |
| PV | 32092 | 23 | — | 0480-tools-1.js |
| PHYS | 32117 | 144 | — | 0480-tools-1.js |
| sigDigits | 32262 | 8 | — | 0480-tools-1.js |
| sigRound | 32272 | 13 | — | 0480-tools-1.js |
| unitShow | 32286 | 1 | — | 0480-tools-1.js |
| supNum | 32287 | 1 | — | 0480-tools-1.js |
| unitDim | 32290 | 8 | — | 0480-tools-1.js |
| physValue | 32300 | 14 | — | 0480-tools-1.js |
| physParse | 32315 | 6 | — | 0480-tools-1.js |
| physSolve | 32322 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32363 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32564 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32565 | 1 | — | 0480-tools-1.js |
| prRng | 32568 | 5 | — | 0480-tools-1.js |
| prGcd | 32573 | 1 | — | 0480-tools-1.js |
| prQ | 32574 | 1 | — | 0480-tools-1.js |
| prQtext | 32575 | 1 | — | 0480-tools-1.js |
| prPoly | 32578 | 9 | — | 0480-tools-1.js |
| prMake | 32588 | 75 | — | 0480-tools-1.js |
| prSteps | 32664 | 1 | — | 0480-tools-1.js |
| prAsk | 32665 | 6 | — | 0480-tools-1.js |
| prAnswer | 32672 | 8 | — | 0480-tools-1.js |
| prParts | 32681 | 7 | — | 0480-tools-1.js |
| prJudge | 32689 | 23 | — | 0480-tools-1.js |
| prHint | 32713 | 11 | — | 0480-tools-1.js |
| prRedo | 32724 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32725 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32726 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32730 | 2 | — | 0480-tools-1.js |
| prIsIT | 32732 | 1 | — | 0480-tools-1.js |
| prSub | 32733 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32734 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32735 | 76 | — | 0480-tools-1.js |
| prAskIT | 32811 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32837 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32849 | 18 | — | 0480-tools-1.js |
| prHintIT | 32868 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32896 | 32 | — | 0480-tools-1.js |
| itGoName | 33044 | 6 | — | 0490-tools-2.js |
| itGo | 33050 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33055 | 23 | — | 0490-tools-2.js |
| openITIndex | 33078 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33092 | 13 | — | 0490-tools-2.js |
| prPrint | 33105 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33115 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33225 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33309 | 1 | — | 0490-tools-2.js |
| cardOf | 33318 | 1 | — | 0490-tools-2.js |
| levelName | 33319 | 1 | — | 0490-tools-2.js |
| openLearn | 33320 | 30 | — | 0490-tools-2.js |
| cardGraph | 33351 | 34 | — | 0490-tools-2.js |
| cardExample | 33389 | 18 | — | 0490-tools-2.js |
| cardSection | 33407 | 1 | — | 0490-tools-2.js |
| symLearned | 33424 | 1 | — | 0490-tools-2.js |
| symDictInto | 33425 | 26 | — | 0490-tools-2.js |
| symExample | 33455 | 7 | — | 0490-tools-2.js |
| symSlider | 33463 | 25 | — | 0490-tools-2.js |
| openSymCard | 33489 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33516 | 33 | — | 0490-tools-2.js |
| openCard | 33550 | 34 | — | 0490-tools-2.js |
| autoArgs | 33585 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33595 | 27 | — | 0490-tools-2.js |
| keyWhere | 33626 | 8 | — | 0490-tools-2.js |
| howShown | 33634 | 1 | — | 0490-tools-2.js |
| howGo | 33635 | 1 | — | 0490-tools-2.js |
| howRow | 33636 | 9 | — | 0490-tools-2.js |
| cardForLine | 33646 | 24 | — | 0490-tools-2.js |
| cardKeys | 33671 | 1 | — | 0490-tools-2.js |
| cardHow | 33676 | 7 | — | 0490-tools-2.js |
| lsE | 33684 | 1 | — | 0490-tools-2.js |
| lsS | 33685 | 1 | — | 0490-tools-2.js |
| lessonFill | 33696 | 10 | — | 0490-tools-2.js |
| prHow | 33707 | 1 | — | 0490-tools-2.js |
| unitSheet | 33710 | 10 | — | 0490-tools-2.js |
| newestLine | 33723 | 1 | — | 0490-tools-2.js |
| openToolId | 33724 | 1 | — | 0490-tools-2.js |
| open3dTry | 33725 | 7 | — | 0490-tools-2.js |
| needLine | 33732 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33733 | 36 | — | 0490-tools-2.js |
| openAppCard | 33769 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33788 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33793 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33801 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33813 | 8 | — | 0500-lists.js |
| openLists | 33821 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33831 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33897 | 2 | — | 0510-result-actions.js |
| copyActs | 33899 | 1 | — | 0510-result-actions.js |
| valueSheet | 33900 | 6 | — | 0510-result-actions.js |
| resultSheet | 33914 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33927 | 7 | — | 0510-result-actions.js |
| keepResult | 33941 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34114 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34319 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34356 | 10 | — | 0520-settings.js |
| fitBar | 34372 | 8 | — | 0520-settings.js |
| fitEntry | 34390 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34406 | 10 | — | 0520-settings.js |
| precisionSheet | 34417 | 14 | — | 0520-settings.js |
| cycle | 34431 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34457 | 5 | — | 0530-about.js |
| shareApp | 34463 | 6 | — | 0530-about.js |
| sendFeedback | 34471 | 9 | — | 0530-about.js |
| openAbout | 34480 | 51 | — | 0530-about.js |
| loadLicenses | 34532 | 10 | — | 0530-about.js |
| openLicenses | 34542 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34572 | 1 | — | 0540-pro.js |
| proPrompt | 34578 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34615 | 5 | — | 0540-pro.js |
| openTerms | 34623 | 1 | — | 0540-pro.js |
| cautionLine | 34629 | 4 | — | 0540-pro.js |
| joinSentences | 34634 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34639 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34651 | 1 | — | 0540-pro.js |
| PRO_LINE | 34653 | 24 | — | 0540-pro.js |
| PRO_INFO | 34678 | 32 | — | 0540-pro.js |
| proFeatures | 34714 | 7 | — | 0540-pro.js |
| proIco | 34744 | 6 | — | 0540-pro.js |
| freeFeatures | 34751 | 6 | — | 0540-pro.js |
| openPro | 34757 | 7 | — | 0540-pro.js |
| proStrip | 34768 | 18 | — | 0540-pro.js |
| fillPro | 34786 | 78 | — | 0540-pro.js |
| buyPro | 34864 | 4 | — | 0540-pro.js |
| restorePro | 34868 | 5 | — | 0540-pro.js |
| proChanged | 34874 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34890 | 30 | — | 0550-export.js |
| plainNumber | 34925 | 4 | — | 0550-export.js |
| clearHistImport | 34937 | 4 | histImport | 0550-export.js |
| importHistory | 34941 | 6 | histImport | 0550-export.js |
| csvContext | 34962 | 6 | — | 0550-export.js |
| readContext | 34968 | 13 | — | 0550-export.js |
| mapSnapshot | 34981 | 1 | — | 0550-export.js |
| fitFormOk | 34986 | 1 | — | 0550-export.js |
| histArith | 34992 | 28 | — | 0550-export.js |
| histValueOk | 35020 | 1 | — | 0550-export.js |
| histDec | 35028 | 1 | — | 0550-export.js |
| histKindCell | 35036 | 1 | — | 0550-export.js |
| histValueCell | 35043 | 1 | — | 0550-export.js |
| histSolFits | 35046 | 9 | — | 0550-export.js |
| histValueFits | 35058 | 21 | — | 0550-export.js |
| histToolFromFile | 35083 | 15 | — | 0550-export.js |
| histKeyExpr | 35099 | 1 | — | 0550-export.js |
| histFromComma | 35101 | 7 | — | 0550-export.js |
| histFromFile | 35112 | 6 | — | 0550-export.js |
| histExprFromFile | 35121 | 4 | — | 0550-export.js |
| histMinute | 35127 | 1 | — | 0550-export.js |
| histFileSame | 35140 | 23 | — | 0550-export.js |
| histAnswerKey | 35166 | 6 | — | 0550-export.js |
| histSameLine | 35175 | 2 | — | 0550-export.js |
| renumberRead | 35181 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35196 | 6 | — | 0550-export.js |
| parseHistoryFile | 35203 | 91 | — | 0550-export.js |
| histCsvKey | 35319 | 1 | — | 0550-export.js |
| readHistoryFile | 35328 | 85 | histPinned | 0550-export.js |
| historyFileText | 35417 | 1 | — | 0550-export.js |
| exportHistory | 35420 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35451 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35456 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35464 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35474 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35480 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35489 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35507 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35537 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35560 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35567 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35602 | 7 | — | 0570-back-pause.js |
| resetKeys | 35613 | 5 | — | 0570-back-pause.js |
| resetSheet | 35618 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35643 | 12 | — | 0570-back-pause.js |
| undoReady | 35657 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35661 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35663 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35666 | 7 | — | 0570-back-pause.js |
| resetAll | 35673 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35703 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35712 | 23 | — | 0570-back-pause.js |
| defsOf | 35735 | 1 | — | 0570-back-pause.js |
| namesGone | 35737 | 10 | — | 0570-back-pause.js |
| putBackLater | 35750 | 7 | — | 0570-back-pause.js |
| lostSheet | 35759 | 10 | — | 0570-back-pause.js |
| resetUndo | 35769 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35830 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35839 | 4 | — | 0570-back-pause.js |
| plainObj | 35843 | 1 | — | 0570-back-pause.js |
| keptInner | 35845 | 1 | — | 0570-back-pause.js |
| nameOk | 35847 | 1 | — | 0570-back-pause.js |
| textOk | 35848 | 1 | — | 0570-back-pause.js |
| defVarOk | 35849 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35850 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35853 | 2 | — | 0570-back-pause.js |
| backupValue | 35856 | 56 | — | 0570-back-pause.js |
| backupCheck | 35915 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35964 | 4 | — | 0570-back-pause.js |
| utf8Size | 35989 | 10 | — | 0570-back-pause.js |
| megabytes | 35999 | 1 | — | 0570-back-pause.js |
| groupedInt | 36000 | 1 | — | 0570-back-pause.js |
| backupOver | 36002 | 35 | — | 0570-back-pause.js |
| backupData | 36038 | 24 | — | 0570-back-pause.js |
| backupExport | 36062 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36099 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36113 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36131 | 13 | — | 0570-back-pause.js |
| backupArrived | 36145 | 7 | — | 0570-back-pause.js |
| backupSheet | 36153 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36183 | 1 | — | 0570-back-pause.js |
| defineEach | 36185 | 12 | — | 0570-back-pause.js |
| backupApply | 36197 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36248 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36249 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36282 | 3 | — | 0580-boot.js |
| activeSkin | 36285 | 1 | — | 0580-boot.js |
| skinFace | 36287 | 6 | — | 0580-boot.js |
| openSettingAt | 36294 | 8 | — | 0580-boot.js |
| openThemes | 36303 | 5 | — | 0580-boot.js |
| closeSkinTip | 36313 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36314 | 21 | skinTip | 0580-boot.js |
| tellBars | 36338 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36348 | 7 | — | 0580-boot.js |
| addKeyHint | 36356 | 4 | — | 0580-boot.js |
| syncKeyHints | 36360 | 6 | — | 0580-boot.js |
| fitKeyHints | 36368 | 13 | — | 0580-boot.js |
| applyTheme | 36382 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36413 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36437 | 20 | — | 0580-boot.js |
| chooseLanguage | 36460 | 5 | — | 0580-boot.js |
| langAutoLabel | 36466 | 5 | — | 0580-boot.js |
| langAutoNote | 36471 | 1 | — | 0580-boot.js |
| setLanguage | 36472 | 25 | — | 0580-boot.js |
| boot | 36521 | 28 | — | 0580-boot.js |
| startupMark | 36554 | 8 | — | 0580-boot.js |
| startEngine | 36562 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
