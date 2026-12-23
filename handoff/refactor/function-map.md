# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,581、ページの関数の一番上の関数 1,613、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22726 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30582 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29616 | 666 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24113 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5016 | 261 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22470 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25549 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27492 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13349 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34098 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16280 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24765 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21556 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32343 | 193 | tools | 0480-tools-1.js |
| openWhole | 8745 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18874 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31320 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20549 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19640 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16503 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21348 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29216 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11087 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32096 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16023 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17066 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25889 | 143 | user definitions | 0380-user-definitions.js |
| casTry | 4495 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15776 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14051 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11248 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1718 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2710 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27726 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1585 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10475 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1725 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2215 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2451 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26059 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7874 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2675 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26187 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29489 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1722 | 47 | 2 | keepLine, releaseKept |
| histSel | 1700 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1727 | 7 | 2 | liveCell, liveCellOff |
| page | 2009 | 7 | 2 | setPage, settingsChanged |
| sugData | 12171 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1702 | 5 | 2 | memAdd, memOp |
| backupTip | 36209 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1700 | 4 | 2 | closeNews, showNews |
| fromBand | 1728 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 4985 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 4985 | 3 | 2 | commit, commitWork |
| skinTip | 36274 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1700 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1727 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1798 | 2 | 2 | autoFold, foldKeys |
| refitT | 778 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 859 | 1 | 2 | openSettings, saveSettings |
| livePending | 1726 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4985 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11625 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12171 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34919 | 1 | 2 | clearHistImport, importHistory |
| S | 827 | 81 | 1 | openSettings |
| NF | 898 | 44 | 1 | applyNumFmt |
| commaMode | 898 | 35 | 1 | applyNumFmt |
| engineReady | 3272 | 11 | 1 | startEngine |
| ansNos | 1602 | 9 | 1 | setAnsNos |
| PRO | 1151 | 6 | 1 | proChanged |
| keysFolded | 2259 | 6 | 1 | foldKeys |
| dualKeys | 2215 | 5 | 1 | applyDualKeys |
| histTouching | 1741 | 4 | 1 | histTouchEnd |
| rpnKeys | 2168 | 4 | 1 | buildKeypad |
| digitsSeen | 26930 | 4 | 1 | digitsMark |
| histReveal | 1731 | 3 | 1 | revealHistLine |
| pinch | 1858 | 3 | 1 | bindPinch |
| engineName | 34432 | 3 | 1 | startEngine |
| toastTimer | 350 | 2 | 1 | toast |
| ansFromPage | 570 | 2 | 1 | setAnsFromPage |
| liveRes | 1726 | 2 | 1 | showPreview |
| progEl | 2387 | 2 | 1 | progBand |
| previewTimer | 3272 | 2 | 1 | exprChanged |
| busyTimer | 4985 | 2 | 1 | commitWork |
| flashTimer | 5298 | 2 | 1 | flashRecorded |
| heldTimer | 381 | 1 | 1 | heldNote |
| fitScales | 778 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 335 | 1 | — | 0020-helpers.js |
| trf | 338 | 1 | — | 0020-helpers.js |
| debounce | 343 | 1 | — | 0020-helpers.js |
| vibrate | 344 | 1 | — | 0020-helpers.js |
| own | 348 | 1 | — | 0020-helpers.js |
| toast | 353 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 382 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 387 | 4 | — | 0020-helpers.js |
| copyText | 393 | 4 | — | 0020-helpers.js |
| openUrl | 397 | 4 | — | 0020-helpers.js |
| manualLang | 411 | 1 | — | 0020-helpers.js |
| manualUrl | 412 | 1 | — | 0020-helpers.js |
| manualPdf | 413 | 1 | — | 0020-helpers.js |
| loadManual | 414 | 11 | — | 0020-helpers.js |
| openManualWeb | 426 | 4 | — | 0020-helpers.js |
| openManual | 431 | 13 | — | 0020-helpers.js |
| renderManual | 444 | 32 | — | 0020-helpers.js |
| manualGo | 476 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 576 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 756 | 1 | — | 0040-settings.js |
| clampText | 757 | 1 | — | 0040-settings.js |
| textFactor | 758 | 1 | — | 0040-settings.js |
| textScale | 759 | 1 | — | 0040-settings.js |
| histScale | 760 | 1 | — | 0040-settings.js |
| wrapMode | 768 | 1 | — | 0040-settings.js |
| wrapChars | 769 | 1 | — | 0040-settings.js |
| applyWrap | 770 | 5 | — | 0040-settings.js |
| applyTextSize | 779 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 795 | 5 | refitT | 0040-settings.js |
| setTextFactor | 802 | 8 | — | 0040-settings.js |
| saveSettings | 860 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 880 | 4 | — | 0050-number-format.js |
| localeFormat | 887 | 11 | — | 0050-number-format.js |
| groupLike | 905 | 14 | — | 0050-number-format.js |
| applyNumFmt | 920 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 952 | 14 | — | 0050-number-format.js |
| isDigit | 966 | 1 | — | 0050-number-format.js |
| ungroupDots | 972 | 5 | — | 0050-number-format.js |
| toInternal | 977 | 10 | — | 0050-number-format.js |
| basedPoint | 988 | 1 | — | 0050-number-format.js |
| toDisplay | 990 | 9 | — | 0050-number-format.js |
| mathSource | 1016 | 13 | — | 0050-number-format.js |
| commaMath | 1030 | 17 | — | 0050-number-format.js |
| decSign | 1048 | 1 | — | 0050-number-format.js |
| digitSpaces | 1060 | 23 | — | 0050-number-format.js |
| groupedRun | 1086 | 11 | — | 0050-number-format.js |
| barsProblem | 1100 | 5 | — | 0050-number-format.js |
| formatProblem | 1106 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1152 | 8 | — | 0060-pro.js |
| proOffered | 1160 | 1 | — | 0060-pro.js |
| hasPro | 1161 | 1 | — | 0060-pro.js |
| proGate | 1232 | 6 | — | 0060-pro.js |
| maxPrecision | 1238 | 1 | — | 0060-pro.js |
| try3dLeft | 1248 | 4 | — | 0060-pro.js |
| can3d | 1252 | 1 | — | 0060-pro.js |
| may3d | 1254 | 1 | — | 0060-pro.js |
| open3dOk | 1256 | 6 | — | 0060-pro.js |
| startTry3d | 1262 | 6 | — | 0060-pro.js |
| endTry3d | 1269 | 7 | — | 0060-pro.js |
| showTry3d | 1276 | 1 | — | 0060-pro.js |
| trycadLeft | 1281 | 1 | — | 0060-pro.js |
| trycadMark | 1285 | 1 | — | 0060-pro.js |
| trycadWasOn | 1286 | 1 | — | 0060-pro.js |
| cadOk | 1287 | 12 | — | 0060-pro.js |
| endTrycad | 1299 | 6 | — | 0060-pro.js |
| left3d | 1307 | 6 | — | 0060-pro.js |
| reviewApi | 1337 | 4 | — | 0060-pro.js |
| reviewRec | 1341 | 1 | — | 0060-pro.js |
| installTime | 1349 | 6 | — | 0060-pro.js |
| reviewWhy | 1356 | 22 | — | 0060-pro.js |
| reviewMoment | 1379 | 6 | — | 0060-pro.js |
| askReview | 1385 | 6 | — | 0060-pro.js |
| reviewNote | 1391 | 1 | — | 0060-pro.js |
| noteUse | 1397 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1402 | 9 | — | 0060-pro.js |
| reviewDone | 1412 | 7 | — | 0060-pro.js |
| decimalsOnly | 1426 | 1 | — | 0060-pro.js |
| optsFor | 1427 | 4 | — | 0060-pro.js |
| addNotes | 1434 | 4 | — | 0060-pro.js |
| exactBeside | 1441 | 4 | — | 0060-pro.js |
| plainerForms | 1445 | 17 | — | 0060-pro.js |
| engineOpts | 1462 | 7 | — | 0060-pro.js |
| timeLimit | 1492 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1510 | 14 | — | 0070-history.js |
| histLineCheck | 1550 | 16 | — | 0070-history.js |
| validAnsNo | 1566 | 1 | — | 0070-history.js |
| histNoOf | 1584 | 1 | — | 0070-history.js |
| numberLines | 1587 | 6 | histNo | 0070-history.js |
| ansSkip | 1601 | 1 | — | 0070-history.js |
| setAnsNos | 1610 | 4 | ansNos | 0070-history.js |
| ansOf | 1616 | 13 | — | 0070-history.js |
| ansFollowHistory | 1631 | 12 | — | 0070-history.js |
| ansNowIndex | 1644 | 6 | — | 0070-history.js |
| ansNowAt | 1651 | 6 | — | 0070-history.js |
| toAsk | 1672 | 1 | — | 0070-history.js |
| askUses | 1673 | 16 | — | 0070-history.js |
| saveHistoryNow | 1690 | 1 | — | 0070-history.js |
| trimHistory | 1693 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1752 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1758 | 1 | — | 0080-elements-1.js |
| histUser | 1759 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1760 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1786 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1801 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1812 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1834 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1840 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1859 | 1 | — | 0080-elements-1.js |
| pinchApply | 1862 | 9 | — | 0080-elements-1.js |
| freezeLong | 1875 | 9 | — | 0080-elements-1.js |
| thawLong | 1884 | 1 | — | 0080-elements-1.js |
| bindPinch | 1885 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1995 | 1 | — | 0080-elements-1.js |
| makeKey | 2034 | 44 | — | 0080-elements-1.js |
| bindPress | 2081 | 26 | — | 0080-elements-1.js |
| openVarPop | 2110 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2124 | 1 | — | 0080-elements-1.js |
| symPage | 2128 | 23 | — | 0080-elements-1.js |
| symFields | 2152 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2169 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2217 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2240 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2241 | 12 | — | 0080-elements-1.js |
| foldKeys | 2260 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2276 | 35 | — | 0080-elements-1.js |
| setPage | 2311 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2324 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2337 | 9 | — | 0080-elements-1.js |
| progOn | 2357 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2358 | 4 | — | 0080-elements-1.js |
| progType | 2363 | 7 | — | 0080-elements-1.js |
| progInt | 2371 | 5 | — | 0080-elements-1.js |
| progParts | 2376 | 11 | — | 0080-elements-1.js |
| progBand | 2388 | 10 | progEl | 0080-elements-1.js |
| progSave | 2398 | 1 | — | 0080-elements-1.js |
| rpnClean | 2414 | 10 | — | 0080-elements-1.js |
| rpnItem | 2425 | 8 | — | 0080-elements-1.js |
| rpnLine | 2434 | 1 | — | 0080-elements-1.js |
| rpnFill | 2436 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2443 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2450 | 1 | — | 0080-elements-1.js |
| rpnSave | 2452 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2453 | 1 | — | 0080-elements-1.js |
| rpnKey | 2457 | 7 | — | 0080-elements-1.js |
| rpnArg | 2467 | 14 | — | 0080-elements-1.js |
| rpnWork | 2484 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2494 | 1 | — | 0080-elements-1.js |
| rpnTake | 2495 | 15 | — | 0080-elements-1.js |
| rpnOp | 2510 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2535 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2546 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2557 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2563 | 7 | — | 0080-elements-1.js |
| rpnShown | 2574 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2587 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2618 | 6 | — | 0080-elements-1.js |
| progRefresh | 2625 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2630 | 37 | — | 0080-elements-1.js |
| offerUndo | 2676 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2681 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2699 | 8 | — | 0080-elements-1.js |
| tgt | 2711 | 1 | — | 0080-elements-1.js |
| targetChanged | 2712 | 1 | — | 0080-elements-1.js |
| boxSelected | 2714 | 1 | — | 0080-elements-1.js |
| insert | 2715 | 32 | — | 0080-elements-1.js |
| naturalKey | 2752 | 17 | — | 0080-elements-1.js |
| naturalMove | 2771 | 11 | — | 0080-elements-1.js |
| mlOn | 2789 | 1 | — | 0080-elements-1.js |
| mlSetup | 2800 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2829 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2831 | 1 | — | 0080-elements-1.js |
| mlFromField | 2834 | 12 | — | 0080-elements-1.js |
| mlChanged | 2847 | 12 | — | 0080-elements-1.js |
| mlWords | 2860 | 5 | — | 0080-elements-1.js |
| mlTeX | 2870 | 15 | — | 0080-elements-1.js |
| mlInsert | 2886 | 11 | — | 0080-elements-1.js |
| mlAction | 2898 | 9 | — | 0080-elements-1.js |
| action | 2907 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2997 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3115 | 14 | — | 0080-elements-1.js |
| autosize | 3129 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3151 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3158 | 15 | — | 0080-elements-1.js |
| revealX | 3173 | 15 | — | 0080-elements-1.js |
| focusExpr | 3188 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3206 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3239 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3255 | 7 | — | 0090-elements-2.js |
| normalizeField | 3262 | 7 | — | 0090-elements-2.js |
| noteField | 3279 | 9 | — | 0090-elements-2.js |
| stepField | 3288 | 13 | — | 0090-elements-2.js |
| syncTyping | 3303 | 1 | — | 0090-elements-2.js |
| exprChanged | 3304 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3325 | 1 | — | 0090-elements-2.js |
| asRead | 3326 | 1 | — | 0090-elements-2.js |
| treeProblem | 3328 | 16 | — | 0090-elements-2.js |
| isOpen | 3345 | 1 | — | 0090-elements-2.js |
| updateMathView | 3349 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3379 | 8 | — | 0090-elements-2.js |
| mathMarks | 3390 | 9 | — | 0090-elements-2.js |
| naturalSource | 3402 | 8 | — | 0090-elements-2.js |
| revealAt | 3410 | 10 | — | 0090-elements-2.js |
| revealIn | 3421 | 5 | — | 0090-elements-2.js |
| inputNotes | 3458 | 74 | — | 0090-elements-2.js |
| withNotes | 3534 | 10 | — | 0090-elements-2.js |
| previewFor | 3546 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3571 | 9 | — | 0090-elements-2.js |
| previewRefs | 3583 | 9 | — | 0090-elements-2.js |
| runPreview | 3592 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3629 | 16 | — | 0090-elements-2.js |
| shownText | 3646 | 6 | — | 0090-elements-2.js |
| displayResult | 3652 | 6 | — | 0090-elements-2.js |
| copyResultText | 3660 | 5 | — | 0090-elements-2.js |
| latexOf | 3668 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3702 | 20 | — | 0090-elements-2.js |
| ungroupText | 3724 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3730 | 4 | — | 0090-elements-2.js |
| resultText | 3734 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3745 | 40 | — | 0090-elements-2.js |
| supText | 3798 | 1 | — | 0090-elements-2.js |
| topApprox | 3800 | 13 | — | 0090-elements-2.js |
| resultLines | 3814 | 7 | — | 0090-elements-2.js |
| hasUnits | 3822 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3828 | 7 | — | 0090-elements-2.js |
| numberNodes | 3838 | 41 | — | 0090-elements-2.js |
| plainInto | 3880 | 14 | — | 0090-elements-2.js |
| groupText | 3900 | 14 | — | 0090-elements-2.js |
| mathWords | 3918 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3982 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4013 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4050 | 7 | — | 0090-elements-2.js |
| showResult | 4057 | 20 | — | 0090-elements-2.js |
| showReply | 4077 | 1 | — | 0090-elements-2.js |
| fitLines | 4080 | 33 | — | 0090-elements-2.js |
| isMathWord | 4116 | 1 | — | 0090-elements-2.js |
| mathResult | 4119 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4259 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4260 | 6 | — | 0090-elements-2.js |
| localMessage | 4266 | 13 | — | 0090-elements-2.js |
| sayable | 4287 | 1 | — | 0090-elements-2.js |
| POLE | 4288 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4289 | 1 | — | 0090-elements-2.js |
| typedCall | 4291 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4295 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4306 | 1 | — | 0100-giac-1.js |
| casKind | 4310 | 4 | — | 0100-giac-1.js |
| lateReply | 4314 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4316 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4327 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4328 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4338 | 7 | — | 0100-giac-1.js |
| casHint | 4346 | 13 | — | 0100-giac-1.js |
| casLoad | 4362 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4366 | 9 | — | 0100-giac-1.js |
| casFailText | 4377 | 1 | — | 0100-giac-1.js |
| casPlain | 4384 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4385 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4390 | 6 | — | 0100-giac-1.js |
| casChecks | 4399 | 1 | — | 0100-giac-1.js |
| casSame | 4400 | 1 | — | 0100-giac-1.js |
| casClose | 4400 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4401 | 1 | — | 0100-giac-1.js |
| casCheck | 4401 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4408 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4438 | 21 | — | 0100-giac-1.js |
| casAngled | 4464 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4470 | 12 | — | 0100-giac-1.js |
| casSigned | 4485 | 9 | — | 0100-giac-1.js |
| casTry | 4495 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4641 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4664 | 64 | — | 0100-giac-1.js |
| whyNone | 4729 | 6 | — | 0100-giac-1.js |
| topArgs | 4736 | 10 | — | 0100-giac-1.js |
| orderNote | 4748 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4751 | 1 | — | 0100-giac-1.js |
| engineForm | 4752 | 1 | — | 0100-giac-1.js |
| exactAgain | 4763 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4774 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4812 | 15 | — | 0100-giac-1.js |
| quantityName | 4827 | 1 | — | 0100-giac-1.js |
| dimText | 4829 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4841 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4846 | 25 | — | 0100-giac-1.js |
| showPreview | 4879 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4891 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4892 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4893 | 36 | — | 0100-giac-1.js |
| inchHint | 4932 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4943 | 1 | — | 0100-giac-1.js |
| symbolNote | 4946 | 20 | — | 0100-giac-1.js |
| inchNote | 4966 | 11 | — | 0100-giac-1.js |
| cutMessage | 4978 | 6 | — | 0100-giac-1.js |
| commit | 4997 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5013 | 3 | — | 0100-giac-1.js |
| commitWork | 5016 | 261 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5292 | 1 | — | 0100-giac-1.js |
| keptStale | 5293 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5295 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5299 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5306 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5352 | 19 | — | 0100-giac-1.js |
| releaseKept | 5373 | 31 | kept | 0100-giac-1.js |
| keptCut | 5410 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5461 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5485 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5495 | 16 | — | 0100-giac-1.js |
| definitionMade | 5511 | 24 | — | 0100-giac-1.js |
| setInput | 5535 | 11 | — | 0100-giac-1.js |
| hasAns | 5552 | 1 | — | 0110-giac-2.js |
| ansResolved | 5553 | 14 | — | 0110-giac-2.js |
| ansAgain | 5572 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5596 | 7 | — | 0110-giac-2.js |
| announce | 5628 | 7 | — | 0110-giac-2.js |
| formBoxes | 5661 | 1 | — | 0110-giac-2.js |
| cfRow | 5663 | 1 | — | 0110-giac-2.js |
| cfCol | 5664 | 1 | — | 0110-giac-2.js |
| cfOp | 5665 | 1 | — | 0110-giac-2.js |
| cfBig | 5666 | 1 | — | 0110-giac-2.js |
| cfT | 5667 | 1 | — | 0110-giac-2.js |
| cfLbl | 5668 | 1 | — | 0110-giac-2.js |
| textWidth | 5768 | 1 | — | 0110-giac-2.js |
| cfTeX | 5770 | 1 | — | 0110-giac-2.js |
| renderTeX | 5771 | 4 | — | 0110-giac-2.js |
| scanBox | 5779 | 11 | — | 0110-giac-2.js |
| boxText | 5791 | 5 | — | 0110-giac-2.js |
| isName | 5796 | 1 | — | 0110-giac-2.js |
| asUnknown | 5799 | 5 | — | 0110-giac-2.js |
| formUnknown | 5807 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5809 | 9 | — | 0110-giac-2.js |
| formVar | 5819 | 5 | — | 0110-giac-2.js |
| formValue | 5824 | 10 | — | 0110-giac-2.js |
| eqNames | 5835 | 4 | — | 0110-giac-2.js |
| countEq | 5839 | 1 | — | 0110-giac-2.js |
| formProblems | 5841 | 36 | — | 0110-giac-2.js |
| formMissing | 5878 | 9 | — | 0110-giac-2.js |
| openForm | 5888 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6011 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6073 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6097 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6147 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6151 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6186 | 7 | — | 0110-giac-2.js |
| showCellPos | 6193 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6198 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6226 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6236 | 1 | — | 0110-giac-2.js |
| buildEquations | 6237 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6271 | 2 | — | 0110-giac-2.js |
| removeEquation | 6273 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6284 | 6 | — | 0110-giac-2.js |
| eqSide | 6291 | 5 | — | 0110-giac-2.js |
| solveExpr | 6296 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6310 | 4 | — | 0110-giac-2.js |
| closeForm | 6314 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6326 | 4 | — | 0110-giac-2.js |
| focusBox | 6333 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6342 | 11 | — | 0110-giac-2.js |
| formEnter | 6356 | 17 | — | 0110-giac-2.js |
| formChanged | 6373 | 68 | — | 0110-giac-2.js |
| revealResult | 6445 | 14 | — | 0110-giac-2.js |
| formInsert | 6460 | 17 | — | 0110-giac-2.js |
| formCalculate | 6477 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6510 | 8 | — | 0110-giac-2.js |
| formRestore | 6518 | 8 | — | 0110-giac-2.js |
| formRemember | 6527 | 19 | — | 0110-giac-2.js |
| keepDraft | 6549 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6554 | 5 | — | 0110-giac-2.js |
| formStep | 6560 | 14 | — | 0110-giac-2.js |
| formClear | 6574 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6585 | 23 | — | 0110-giac-2.js |
| matrixCells | 6609 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6619 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6632 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6649 | 11 | — | 0110-giac-2.js |
| pasteValue | 6662 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6670 | 10 | — | 0110-giac-2.js |
| pastedValues | 6681 | 12 | — | 0110-giac-2.js |
| pasteText | 6695 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6701 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6768 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6777 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6806 | 27 | — | 0110-giac-2.js |
| parseBlock | 6833 | 17 | — | 0110-giac-2.js |
| formPaste | 6850 | 42 | — | 0110-giac-2.js |
| splitTop | 6894 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6905 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6948 | 9 | — | 0110-giac-2.js |
| hasX | 6963 | 1 | — | 0110-giac-2.js |
| r6 | 6964 | 1 | — | 0110-giac-2.js |
| eqVars | 6965 | 4 | — | 0110-giac-2.js |
| formGraphable | 6969 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6989 | 12 | — | 0110-giac-2.js |
| around | 7001 | 1 | — | 0110-giac-2.js |
| pairText | 7002 | 1 | — | 0110-giac-2.js |
| formGraph | 7003 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7087 | 11 | — | 0120-giac-3.js |
| plotSystem | 7099 | 15 | — | 0120-giac-3.js |
| matrixRows | 7125 | 15 | — | 0120-giac-3.js |
| graphRoute | 7140 | 39 | — | 0120-giac-3.js |
| graphOf | 7179 | 23 | — | 0120-giac-3.js |
| graphLabel | 7203 | 2 | — | 0120-giac-3.js |
| plottable | 7210 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7219 | 1 | — | 0120-giac-3.js |
| beforeClose | 7221 | 4 | — | 0120-giac-3.js |
| selectBox | 7227 | 17 | — | 0120-giac-3.js |
| firstPart | 7246 | 1 | — | 0120-giac-3.js |
| referenceParts | 7260 | 1 | — | 0120-giac-3.js |
| referenceText | 7261 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7262 | 1 | — | 0120-giac-3.js |
| lineRefs | 7264 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7265 | 20 | — | 0120-giac-3.js |
| resolveRefs | 7292 | 20 | — | 0120-giac-3.js |
| putAns | 7315 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7326 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7328 | 1 | — | 0120-giac-3.js |
| rowValue | 7359 | 8 | — | 0120-giac-3.js |
| insertText | 7370 | 1 | — | 0120-giac-3.js |
| wrapValue | 7371 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7374 | 7 | — | 0120-giac-3.js |
| roundHowText | 7382 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7388 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7394 | 1 | — | 0120-giac-3.js |
| sureZeros | 7399 | 5 | — | 0120-giac-3.js |
| farFrom | 7405 | 8 | — | 0120-giac-3.js |
| halfUlp | 7414 | 1 | — | 0120-giac-3.js |
| keptValue | 7422 | 7 | — | 0120-giac-3.js |
| applyUnc | 7431 | 1 | — | 0120-giac-3.js |
| settlePM | 7436 | 1 | — | 0120-giac-3.js |
| settleUnc | 7441 | 22 | — | 0120-giac-3.js |
| pmRight | 7480 | 1 | — | 0120-giac-3.js |
| lossKind | 7481 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7496 | 1 | — | 0120-giac-3.js |
| lossFound | 7499 | 18 | — | 0120-giac-3.js |
| settleLoss | 7519 | 34 | — | 0120-giac-3.js |
| lossPreview | 7555 | 6 | — | 0120-giac-3.js |
| decParts | 7563 | 1 | — | 0120-giac-3.js |
| sigDigits | 7565 | 1 | — | 0120-giac-3.js |
| roundSig | 7567 | 1 | — | 0120-giac-3.js |
| decAgree | 7569 | 1 | — | 0120-giac-3.js |
| curPrecision | 7571 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7575 | 1 | — | 0120-giac-3.js |
| ansBack | 7591 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7609 | 1 | — | 0120-giac-3.js |
| bigGet | 7615 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7618 | 1 | — | 0120-giac-3.js |
| bigTried | 7619 | 1 | — | 0120-giac-3.js |
| hpGet | 7620 | 1 | — | 0120-giac-3.js |
| selUnc | 7624 | 5 | — | 0120-giac-3.js |
| lineUsable | 7630 | 1 | — | 0120-giac-3.js |
| refApprox | 7632 | 6 | — | 0120-giac-3.js |
| refineRefs | 7642 | 36 | — | 0120-giac-3.js |
| askExact | 7684 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7692 | 10 | — | 0120-giac-3.js |
| knowSure | 7704 | 26 | — | 0120-giac-3.js |
| sureRefs | 7731 | 1 | — | 0120-giac-3.js |
| lineAgain | 7737 | 1 | — | 0120-giac-3.js |
| ungrouped | 7738 | 1 | — | 0120-giac-3.js |
| bigExact | 7739 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7780 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7792 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7798 | 4 | — | 0120-giac-3.js |
| insertResult | 7803 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7841 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7850 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7852 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7858 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7859 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7867 | 1 | — | 0120-giac-3.js |
| renderHistory | 7875 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7914 | 4 | — | 0120-giac-3.js |
| drawOlder | 7918 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7933 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7937 | 12 | — | 0120-giac-3.js |
| historyItem | 7950 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8013 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8039 | 16 | — | 0120-giac-3.js |
| oneItems | 8061 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8062 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8063 | 11 | — | 0120-giac-3.js |
| oneLines | 8074 | 14 | — | 0120-giac-3.js |
| edgeFade | 8090 | 6 | — | 0120-giac-3.js |
| fadeSel | 8100 | 1 | — | 0120-giac-3.js |
| fadesIn | 8101 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8114 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8123 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8149 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8200 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8201 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8209 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8243 | 93 | — | 0120-giac-3.js |
| functionOfX | 8339 | 8 | — | 0120-giac-3.js |
| outerParens | 8348 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8367 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8426 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8436 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8446 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8459 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8463 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8475 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8477 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8490 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8493 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8513 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8519 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8520 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8527 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8557 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8558 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8562 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8580 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8698 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8745 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8931 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8993 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9025 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9046 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10160 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10174 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10177 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10183 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10184 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10201 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10205 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10206 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10218 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10228 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10290 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10330 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10459 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10501 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10508 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10509 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10521 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10522 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10523 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10524 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10530 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10556 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10564 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10630 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10672 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10681 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10690 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10699 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10709 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10723 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10739 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10744 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10756 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10757 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10759 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10762 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10768 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10781 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10782 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10784 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10791 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10809 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10820 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10825 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10839 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10854 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10868 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10869 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 10918 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10920 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10963 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10981 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10989 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11010 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11011 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 11023 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11039 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11073 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11087 | 152 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11240 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11249 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11267 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11276 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11297 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11303 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11324 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11330 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11340 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11355 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11387 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11392 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11431 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11460 | 17 | — | 0150-a-line-of-the.js |
| panel | 11479 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11524 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11597 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11605 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11626 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11631 | 14 | — | 0160-examples.js |
| runStarter | 11645 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11655 | 1 | — | 0160-examples.js |
| useExample | 11797 | 5 | — | 0160-examples.js |
| openExamples | 11802 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11836 | 32 | — | 0170-catalogs.js |
| addRegionCurrency | 11874 | 7 | — | 0170-catalogs.js |
| catName | 11918 | 1 | — | 0170-catalogs.js |
| openCatalog | 12037 | 73 | — | 0170-catalogs.js |
| catalogRow | 12110 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12144 | 11 | — | 0170-catalogs.js |
| useItem | 12155 | 5 | — | 0170-catalogs.js |
| unitText | 12197 | 5 | — | 0170-catalogs.js |
| loadSugData | 12202 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12209 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12237 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12253 | 15 | — | 0170-catalogs.js |
| unitsIn | 12270 | 14 | — | 0170-catalogs.js |
| unitNote | 12284 | 1 | — | 0170-catalogs.js |
| conversionChips | 12319 | 13 | — | 0170-catalogs.js |
| nameChips | 12334 | 40 | — | 0170-catalogs.js |
| unitCategory | 12375 | 4 | — | 0170-catalogs.js |
| showSuggest | 12379 | 11 | — | 0170-catalogs.js |
| applySuggest | 12391 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12412 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12454 | 62 | — | 0170-catalogs.js |
| argContext | 12521 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12539 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12575 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12603 | 1 | — | 0180-plot.js |
| topParts | 12605 | 12 | — | 0180-plot.js |
| topEquals | 12618 | 9 | — | 0180-plot.js |
| lineItems | 12630 | 28 | — | 0180-plot.js |
| equal2dKey | 12662 | 1 | — | 0180-plot.js |
| equal2dFor | 12663 | 9 | — | 0180-plot.js |
| plotItems | 12672 | 7 | — | 0180-plot.js |
| itemDefines | 12682 | 1 | — | 0180-plot.js |
| boxKind | 12697 | 1 | — | 0180-plot.js |
| tRange | 12699 | 1 | — | 0180-plot.js |
| sampleCurve | 12701 | 27 | — | 0180-plot.js |
| marchCells | 12730 | 48 | — | 0180-plot.js |
| gridAxis | 12778 | 1 | — | 0180-plot.js |
| computeImplicit | 12780 | 50 | — | 0180-plot.js |
| implicitWindow | 12831 | 8 | — | 0180-plot.js |
| shownExpr | 12842 | 1 | — | 0180-plot.js |
| setItems | 12843 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12883 | 1 | — | 0190-sliders.js |
| sliderLetters | 12885 | 10 | — | 0190-sliders.js |
| withSliders | 12896 | 7 | — | 0190-sliders.js |
| sliderOf | 12906 | 9 | — | 0190-sliders.js |
| sliderSet | 12915 | 5 | — | 0190-sliders.js |
| sliderValues | 12920 | 5 | — | 0190-sliders.js |
| sliderShown | 12925 | 1 | — | 0190-sliders.js |
| sliderBox | 12928 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13056 | 22 | — | 0190-sliders.js |
| sliderGif | 13080 | 39 | — | 0190-sliders.js |
| frameWithBand | 13120 | 12 | — | 0190-sliders.js |
| closedCurve | 13134 | 6 | — | 0190-sliders.js |
| selfCrossings | 13146 | 35 | — | 0190-sliders.js |
| crossesItself | 13181 | 38 | — | 0190-sliders.js |
| overlapShare | 13222 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13258 | 1 | — | 0190-sliders.js |
| curveValue | 13259 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13275 | 23 | — | 0190-sliders.js |
| computeCurves | 13298 | 12 | — | 0190-sliders.js |
| curvesBox | 13311 | 8 | — | 0190-sliders.js |
| drawCurves | 13319 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13339 | 10 | — | 0190-sliders.js |
| openPlot | 13349 | 207 | — | 0190-sliders.js |
| openPlotWith | 13564 | 30 | — | 0190-sliders.js |
| askEngine | 13599 | 4 | — | 0190-sliders.js |
| askNumber | 13608 | 4 | — | 0190-sliders.js |
| askText | 13614 | 1 | — | 0190-sliders.js |
| withoutC | 13618 | 8 | — | 0190-sliders.js |
| applyPending | 13627 | 45 | — | 0190-sliders.js |
| compute | 13672 | 98 | — | 0190-sliders.js |
| autoView | 13770 | 50 | — | 0190-sliders.js |
| ctlRoom | 13821 | 4 | — | 0190-sliders.js |
| withoutRoom | 13826 | 5 | — | 0190-sliders.js |
| gifRoom | 13832 | 5 | — | 0190-sliders.js |
| niceStep | 13837 | 6 | — | 0190-sliders.js |
| engineNum | 13844 | 3 | — | 0190-sliders.js |
| fmt | 13848 | 7 | — | 0190-sliders.js |
| gridValues | 13857 | 8 | — | 0190-sliders.js |
| viewOk | 13866 | 4 | — | 0190-sliders.js |
| draw | 13870 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13981 | 27 | — | 0190-sliders.js |
| shortValue | 14010 | 10 | — | 0190-sliders.js |
| zoom | 14020 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14051 | 134 | — | 0190-sliders.js |
| showPoint | 14185 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14211 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14259 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14260 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14265 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14281 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14285 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14286 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14301 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14330 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14340 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14361 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14413 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14417 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14418 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14420 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14424 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14435 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14446 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14456 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14482 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14498 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14519 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14526 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14533 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14552 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14570 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14572 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14585 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14612 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14614 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14619 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14632 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14640 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14642 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14662 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14685 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14691 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14698 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14717 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14748 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14760 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14773 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14775 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14780 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14786 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14787 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14789 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14790 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14797 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14808 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14836 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14904 | 62 | — | 0230-area.js |
| syncAreaBox | 14967 | 8 | — | 0230-area.js |
| setAreaOpen | 14977 | 11 | — | 0230-area.js |
| revToggled | 14990 | 11 | — | 0230-area.js |
| revFailed | 15009 | 6 | — | 0230-area.js |
| revLit | 15015 | 1 | — | 0230-area.js |
| revTo3d | 15016 | 25 | — | 0230-area.js |
| revHint | 15043 | 13 | — | 0230-area.js |
| revReady | 15058 | 7 | — | 0230-area.js |
| buildShapes | 15069 | 27 | — | 0230-area.js |
| buildShapes2d | 15096 | 1 | — | 0230-area.js |
| drawShape2d | 15099 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15111 | 23 | — | 0230-area.js |
| areaG | 15134 | 1 | — | 0230-area.js |
| areaTyped | 15138 | 1 | — | 0230-area.js |
| areaPairChanged | 15139 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15211 | 16 | — | 0230-area.js |
| findCrossings | 15231 | 35 | — | 0230-area.js |
| crossingsOver | 15269 | 12 | — | 0230-area.js |
| niceNumber | 15283 | 14 | — | 0230-area.js |
| short | 15297 | 1 | — | 0230-area.js |
| numberPart | 15299 | 4 | — | 0230-area.js |
| splitRoots | 15304 | 8 | — | 0230-area.js |
| computeArea | 15315 | 11 | — | 0230-area.js |
| areaNotDrawn | 15327 | 10 | — | 0230-area.js |
| areaKey | 15338 | 4 | — | 0230-area.js |
| showAreaMode | 15342 | 7 | — | 0230-area.js |
| setAreaMode | 15349 | 11 | — | 0230-area.js |
| revealArea | 15361 | 9 | — | 0230-area.js |
| computeAreaOnly | 15371 | 75 | — | 0230-area.js |
| seriesY | 15448 | 11 | — | 0230-area.js |
| drawArea | 15459 | 88 | — | 0230-area.js |
| fmtK | 15548 | 5 | — | 0230-area.js |
| revState | 15554 | 4 | — | 0230-area.js |
| revUndoable | 15558 | 12 | — | 0230-area.js |
| revRestore | 15570 | 7 | — | 0230-area.js |
| revOpen | 15578 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15597 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15598 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15600 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15605 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15617 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15620 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15635 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15669 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15676 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15684 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15705 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15715 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15719 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15774 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15776 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15914 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15941 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16023 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16169 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16201 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16214 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16230 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16231 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16233 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16245 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16258 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16265 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16269 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16280 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16486 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16503 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16668 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16686 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16689 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16713 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16733 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16740 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16765 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16778 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16844 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16957 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16992 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17005 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17035 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17057 | 1 | — | 0260-volume.js |
| shapeTo3d | 17059 | 7 | — | 0260-volume.js |
| buildVolume3d | 17066 | 143 | — | 0260-volume.js |
| volumeAuto | 17211 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17223 | 6 | — | 0260-volume.js |
| drawSphere | 17231 | 26 | — | 0260-volume.js |
| clearVolume | 17258 | 8 | — | 0260-volume.js |
| setVolumeShade | 17268 | 15 | — | 0260-volume.js |
| solidNow | 17291 | 7 | — | 0260-volume.js |
| showSolidValues | 17298 | 17 | — | 0260-volume.js |
| solidRefresh | 17316 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17321 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17328 | 30 | — | 0260-volume.js |
| volumeSetup | 17359 | 10 | — | 0260-volume.js |
| realRegion | 17379 | 10 | — | 0260-volume.js |
| findRealRegion | 17389 | 58 | — | 0260-volume.js |
| signChanges | 17448 | 9 | — | 0260-volume.js |
| polar | 17457 | 1 | — | 0260-volume.js |
| regionExpr | 17460 | 6 | — | 0260-volume.js |
| regionNumeric | 17468 | 10 | — | 0260-volume.js |
| regionDigits | 17479 | 1 | — | 0260-volume.js |
| regionExact | 17485 | 1 | — | 0260-volume.js |
| regionIntegral | 17488 | 9 | — | 0260-volume.js |
| aboutValue | 17498 | 1 | — | 0260-volume.js |
| computeVolume | 17501 | 32 | — | 0260-volume.js |
| encOffer | 17536 | 9 | — | 0260-volume.js |
| computeSurface | 17547 | 64 | — | 0260-volume.js |
| encD | 17634 | 1 | — | 0260-volume.js |
| encGrid | 17636 | 5 | — | 0260-volume.js |
| encParts | 17642 | 22 | — | 0260-volume.js |
| encEdge | 17666 | 14 | — | 0260-volume.js |
| nearSimples | 17681 | 12 | — | 0260-volume.js |
| nearSimple | 17693 | 1 | — | 0260-volume.js |
| shiftSq | 17695 | 1 | — | 0260-volume.js |
| encValues | 17697 | 1 | — | 0260-volume.js |
| encRound | 17699 | 39 | — | 0260-volume.js |
| encRect | 17740 | 33 | — | 0260-volume.js |
| encSum | 17775 | 28 | — | 0260-volume.js |
| encNumeric | 17805 | 6 | — | 0260-volume.js |
| encText | 17812 | 12 | — | 0260-volume.js |
| encExpr | 17826 | 13 | — | 0260-volume.js |
| encIntegral | 17841 | 20 | — | 0260-volume.js |
| encRegion | 17864 | 34 | — | 0260-volume.js |
| computeEnclosed | 17899 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17989 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17990 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18003 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18015 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18036 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18038 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18138 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18211 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18228 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18228 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18230 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18237 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18252 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18260 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18266 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18300 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18310 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18322 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18406 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18412 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18421 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18493 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18495 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18504 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18529 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18560 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18626 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18646 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18659 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18670 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18671 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18677 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18727 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18728 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18734 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18758 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18767 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18798 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18805 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18808 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18815 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18833 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18837 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18861 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18868 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18873 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18874 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19058 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19071 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19121 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19129 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19145 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19179 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19197 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19198 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19205 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19211 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19223 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19228 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19243 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19262 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19283 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19333 | 10 | — | 0290-3d-plot-1.js |
| labText | 19344 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19347 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19348 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19359 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19374 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19379 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19398 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19413 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19442 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19444 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19446 | 1 | — | 0290-3d-plot-1.js |
| digits | 19448 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19458 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19462 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19469 | 29 | — | 0290-3d-plot-1.js |
| digText | 19499 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19508 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19510 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19512 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19516 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19528 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19608 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19617 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19633 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19640 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19813 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19840 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19869 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19890 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19902 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19915 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19928 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 19986 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19989 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20018 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20096 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20127 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20168 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20213 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20220 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20226 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20235 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20240 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20246 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20247 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20248 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20252 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20253 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20254 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20262 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20314 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20338 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20395 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20425 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20456 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20480 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20487 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20542 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20549 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20760 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20779 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20822 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20825 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20826 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20828 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20832 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20838 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20953 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21002 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21022 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21157 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21170 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21227 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21348 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21513 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21556 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21756 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21777 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21779 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21790 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21809 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21840 | 1 | — | 0310-3d-plot-3.js |
| pp | 21842 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21845 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21852 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21862 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21869 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21907 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21947 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21955 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21962 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21992 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21994 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22001 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22018 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22032 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22107 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22222 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22292 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22321 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22374 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22399 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22458 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22470 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22722 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22726 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23509 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23522 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23543 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23574 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23794 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23795 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23797 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23806 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23807 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23809 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23812 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23813 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23819 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23830 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23831 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23844 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23877 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23891 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23911 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23934 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23958 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23979 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23994 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24014 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24040 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24050 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24074 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24087 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24113 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24650 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24656 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24658 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24677 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24735 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24739 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24745 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24753 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24765 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24969 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24972 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24975 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24976 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24977 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25003 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25010 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25022 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25031 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25051 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25074 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25080 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25084 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25103 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25141 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25185 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25219 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25221 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25222 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25228 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25230 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25242 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25255 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25267 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25278 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25297 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25310 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25332 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25339 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25351 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25356 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25401 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25429 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25444 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25481 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25549 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25769 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25794 | 14 | — | 0380-user-definitions.js |
| noteNames | 25809 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25825 | 27 | — | 0380-user-definitions.js |
| renameDef | 25856 | 9 | — | 0380-user-definitions.js |
| defsNow | 25866 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25872 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25888 | 1 | — | 0380-user-definitions.js |
| openDefs | 25889 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26033 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26041 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26060 | 9 | — | 0390-exchange-rates.js |
| openRates | 26069 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26103 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26113 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26114 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26123 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26134 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26144 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26188 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26209 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26221 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26234 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26247 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26248 | 28 | — | 0400-history-search-selection.js |
| selKey | 26281 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26282 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26306 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26331 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26339 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26368 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26376 | 12 | — | 0400-history-search-selection.js |
| selMore | 26388 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26461 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26466 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26478 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26479 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26495 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26504 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26529 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26554 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26568 | 7 | — | 0410-memory-keys.js |
| showMemory | 26575 | 9 | — | 0410-memory-keys.js |
| memOp | 26590 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26607 | 3 | — | 0410-memory-keys.js |
| memAdd | 26610 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26664 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26669 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26686 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26696 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26702 | 5 | — | 0420-what-is-new.js |
| closeNews | 26709 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26710 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26761 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26784 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26785 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26788 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26799 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26801 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26830 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26840 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26845 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26854 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26904 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26906 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26922 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26931 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26940 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26958 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26980 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26998 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27007 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27024 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27027 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27033 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27042 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27052 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27063 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27087 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27108 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27109 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27123 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27129 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27135 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27150 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27254 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27261 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27289 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27295 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27304 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27311 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27318 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27320 | 1 | — | 0440-everyday-calculations.js |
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
| openUnitPriceTool | 27919 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28007 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28020 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28053 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28117 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28119 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28157 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28164 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28166 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28167 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28169 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28169 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28171 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28173 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28176 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28180 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28180 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28182 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28183 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28184 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28186 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28188 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28201 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28205 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28206 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28210 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28269 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28279 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28289 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28387 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28461 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28510 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28584 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28624 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28630 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28688 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28695 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28697 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28717 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28718 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28719 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28721 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28724 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28725 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28771 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28786 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28790 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28796 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28802 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28848 | 1 | — | 0450-conversion.js |
| fuelFrom | 28849 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28852 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28871 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28873 | 5 | — | 0460-statistics-1.js |
| statNum | 28879 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28894 | 5 | — | 0460-statistics-1.js |
| statVal | 28903 | 4 | — | 0460-statistics-1.js |
| statPlain | 28915 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28926 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28938 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28950 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28963 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28970 | 4 | — | 0460-statistics-1.js |
| statMedian | 28980 | 1 | — | 0460-statistics-1.js |
| statSum | 28984 | 5 | — | 0460-statistics-1.js |
| statOne | 28990 | 17 | — | 0460-statistics-1.js |
| allSame | 29010 | 1 | — | 0460-statistics-1.js |
| statLine | 29013 | 17 | — | 0460-statistics-1.js |
| statR2 | 29032 | 10 | — | 0460-statistics-1.js |
| statModels | 29043 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29162 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29172 | 14 | — | 0460-statistics-1.js |
| slipKey | 29214 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29216 | 155 | — | 0460-statistics-1.js |
| importDecode | 29386 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29403 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29424 | 7 | — | 0460-statistics-1.js |
| importParse | 29432 | 33 | — | 0460-statistics-1.js |
| importFailText | 29465 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29476 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29491 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29566 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29590 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29596 | 2 | — | 0460-statistics-1.js |
| noteWord | 29600 | 1 | — | 0460-statistics-1.js |
| noteUses | 29602 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29616 | 666 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30287 | 9 | — | 0460-statistics-1.js |
| DISTS | 30297 | 7 | — | 0460-statistics-1.js |
| distCheck | 30306 | 7 | — | 0460-statistics-1.js |
| distPdf | 30314 | 14 | — | 0460-statistics-1.js |
| distMoments | 30349 | 7 | — | 0470-statistics-2.js |
| distRange | 30356 | 8 | — | 0470-statistics-2.js |
| distExpr | 30370 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30387 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30430 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30458 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30474 | 8 | — | 0470-statistics-2.js |
| tickNum | 30482 | 1 | — | 0470-statistics-2.js |
| binStep | 30486 | 10 | — | 0470-statistics-2.js |
| statPoly | 30497 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30518 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30520 | 1 | — | 0470-statistics-2.js |
| statsNow | 30526 | 1 | — | 0470-statistics-2.js |
| statsWith | 30533 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30545 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30568 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30582 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31320 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31707 | 1 | — | 0480-tools-1.js |
| toolMatches | 31708 | 6 | — | 0480-tools-1.js |
| toolTexts | 31719 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31732 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31741 | 4 | — | 0480-tools-1.js |
| toolMoment | 31750 | 1 | — | 0480-tools-1.js |
| toolCopy | 31751 | 1 | — | 0480-tools-1.js |
| toolKeep | 31752 | 1 | — | 0480-tools-1.js |
| toolMemo | 31754 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31755 | 1 | — | 0480-tools-1.js |
| itApi | 31756 | 8 | — | 0480-tools-1.js |
| loadCAD | 31765 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31771 | 4 | — | 0480-tools-1.js |
| cadApi | 31775 | 12 | — | 0480-tools-1.js |
| openCAD | 31787 | 4 | — | 0480-tools-1.js |
| pickCad | 31793 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31818 | 8 | — | 0480-tools-1.js |
| cadArrived | 31826 | 26 | — | 0480-tools-1.js |
| loadAR | 31853 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31856 | 4 | — | 0480-tools-1.js |
| arApi | 31862 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31869 | 3 | — | 0480-tools-1.js |
| loadTech | 31875 | 4 | — | 0480-tools-1.js |
| jsonOf | 31879 | 1 | — | 0480-tools-1.js |
| techApi | 31880 | 23 | — | 0480-tools-1.js |
| openTech | 31903 | 3 | — | 0480-tools-1.js |
| addToolLine | 31908 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31922 | 1 | — | 0480-tools-1.js |
| itKindOf | 31927 | 15 | — | 0480-tools-1.js |
| itWork | 31942 | 4 | — | 0480-tools-1.js |
| itPreview | 31947 | 8 | — | 0480-tools-1.js |
| itCommit | 31956 | 8 | — | 0480-tools-1.js |
| updateItBand | 31967 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31983 | 3 | — | 0480-tools-1.js |
| useTool | 31986 | 11 | — | 0480-tools-1.js |
| toolRow | 31997 | 5 | — | 0480-tools-1.js |
| openTools | 32002 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32068 | 2 | — | 0480-tools-1.js |
| PV | 32071 | 23 | — | 0480-tools-1.js |
| PHYS | 32096 | 144 | — | 0480-tools-1.js |
| sigDigits | 32241 | 8 | — | 0480-tools-1.js |
| sigRound | 32251 | 13 | — | 0480-tools-1.js |
| unitShow | 32265 | 1 | — | 0480-tools-1.js |
| supNum | 32266 | 1 | — | 0480-tools-1.js |
| unitDim | 32269 | 8 | — | 0480-tools-1.js |
| physValue | 32279 | 15 | — | 0480-tools-1.js |
| physParse | 32295 | 6 | — | 0480-tools-1.js |
| physSolve | 32302 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32343 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32544 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32545 | 1 | — | 0480-tools-1.js |
| prRng | 32548 | 5 | — | 0480-tools-1.js |
| prGcd | 32553 | 1 | — | 0480-tools-1.js |
| prQ | 32554 | 1 | — | 0480-tools-1.js |
| prQtext | 32555 | 1 | — | 0480-tools-1.js |
| prPoly | 32558 | 9 | — | 0480-tools-1.js |
| prMake | 32568 | 75 | — | 0480-tools-1.js |
| prSteps | 32644 | 1 | — | 0480-tools-1.js |
| prAsk | 32645 | 6 | — | 0480-tools-1.js |
| prAnswer | 32652 | 8 | — | 0480-tools-1.js |
| prParts | 32661 | 7 | — | 0480-tools-1.js |
| prJudge | 32669 | 23 | — | 0480-tools-1.js |
| prHint | 32693 | 11 | — | 0480-tools-1.js |
| prRedo | 32704 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32705 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32706 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32710 | 2 | — | 0480-tools-1.js |
| prIsIT | 32712 | 1 | — | 0480-tools-1.js |
| prSub | 32713 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32714 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32715 | 76 | — | 0480-tools-1.js |
| prAskIT | 32791 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32817 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32829 | 18 | — | 0480-tools-1.js |
| prHintIT | 32848 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32876 | 32 | — | 0480-tools-1.js |
| itGoName | 33024 | 6 | — | 0490-tools-2.js |
| itGo | 33030 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33035 | 23 | — | 0490-tools-2.js |
| openITIndex | 33058 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33072 | 13 | — | 0490-tools-2.js |
| prPrint | 33085 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33095 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33205 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33289 | 1 | — | 0490-tools-2.js |
| cardOf | 33298 | 1 | — | 0490-tools-2.js |
| levelName | 33299 | 1 | — | 0490-tools-2.js |
| openLearn | 33300 | 30 | — | 0490-tools-2.js |
| cardGraph | 33331 | 34 | — | 0490-tools-2.js |
| cardExample | 33369 | 18 | — | 0490-tools-2.js |
| cardSection | 33387 | 1 | — | 0490-tools-2.js |
| symLearned | 33404 | 1 | — | 0490-tools-2.js |
| symDictInto | 33405 | 26 | — | 0490-tools-2.js |
| symExample | 33435 | 7 | — | 0490-tools-2.js |
| symSlider | 33443 | 25 | — | 0490-tools-2.js |
| openSymCard | 33469 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33496 | 33 | — | 0490-tools-2.js |
| openCard | 33530 | 34 | — | 0490-tools-2.js |
| autoArgs | 33565 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33575 | 27 | — | 0490-tools-2.js |
| keyWhere | 33606 | 8 | — | 0490-tools-2.js |
| howShown | 33614 | 1 | — | 0490-tools-2.js |
| howGo | 33615 | 1 | — | 0490-tools-2.js |
| howRow | 33616 | 9 | — | 0490-tools-2.js |
| cardForLine | 33626 | 24 | — | 0490-tools-2.js |
| cardKeys | 33651 | 1 | — | 0490-tools-2.js |
| cardHow | 33656 | 7 | — | 0490-tools-2.js |
| lsE | 33664 | 1 | — | 0490-tools-2.js |
| lsS | 33665 | 1 | — | 0490-tools-2.js |
| ownText | 33667 | 1 | — | 0490-tools-2.js |
| lessonFill | 33678 | 10 | — | 0490-tools-2.js |
| prHow | 33690 | 1 | — | 0490-tools-2.js |
| unitSheet | 33693 | 10 | — | 0490-tools-2.js |
| newestLine | 33706 | 1 | — | 0490-tools-2.js |
| openToolId | 33707 | 1 | — | 0490-tools-2.js |
| open3dTry | 33708 | 7 | — | 0490-tools-2.js |
| needLine | 33715 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33716 | 36 | — | 0490-tools-2.js |
| openAppCard | 33752 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33771 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33776 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33784 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33796 | 8 | — | 0500-lists.js |
| openLists | 33804 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33814 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33881 | 2 | — | 0510-result-actions.js |
| copyActs | 33883 | 1 | — | 0510-result-actions.js |
| valueSheet | 33884 | 6 | — | 0510-result-actions.js |
| resultSheet | 33898 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33911 | 7 | — | 0510-result-actions.js |
| keepResult | 33925 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34098 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34303 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34340 | 11 | — | 0520-settings.js |
| fitBar | 34357 | 8 | — | 0520-settings.js |
| fitEntry | 34375 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34391 | 10 | — | 0520-settings.js |
| precisionSheet | 34402 | 14 | — | 0520-settings.js |
| cycle | 34416 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34442 | 5 | — | 0530-about.js |
| shareApp | 34448 | 6 | — | 0530-about.js |
| sendFeedback | 34456 | 9 | — | 0530-about.js |
| openAbout | 34465 | 51 | — | 0530-about.js |
| loadLicenses | 34517 | 10 | — | 0530-about.js |
| openLicenses | 34527 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34557 | 1 | — | 0540-pro.js |
| proPrompt | 34563 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34600 | 5 | — | 0540-pro.js |
| openTerms | 34608 | 1 | — | 0540-pro.js |
| cautionLine | 34614 | 4 | — | 0540-pro.js |
| joinSentences | 34619 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34624 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34636 | 1 | — | 0540-pro.js |
| PRO_LINE | 34638 | 24 | — | 0540-pro.js |
| PRO_INFO | 34663 | 32 | — | 0540-pro.js |
| proFeatures | 34699 | 7 | — | 0540-pro.js |
| proIco | 34729 | 6 | — | 0540-pro.js |
| freeFeatures | 34736 | 6 | — | 0540-pro.js |
| openPro | 34742 | 7 | — | 0540-pro.js |
| proStrip | 34753 | 18 | — | 0540-pro.js |
| fillPro | 34771 | 78 | — | 0540-pro.js |
| buyPro | 34849 | 4 | — | 0540-pro.js |
| restorePro | 34853 | 5 | — | 0540-pro.js |
| proChanged | 34859 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34875 | 30 | — | 0550-export.js |
| plainNumber | 34910 | 4 | — | 0550-export.js |
| clearHistImport | 34922 | 4 | histImport | 0550-export.js |
| importHistory | 34926 | 6 | histImport | 0550-export.js |
| csvContext | 34947 | 6 | — | 0550-export.js |
| readContext | 34953 | 13 | — | 0550-export.js |
| mapSnapshot | 34966 | 1 | — | 0550-export.js |
| fitFormOk | 34971 | 1 | — | 0550-export.js |
| histArith | 34972 | 1 | — | 0550-export.js |
| histValueOk | 34973 | 1 | — | 0550-export.js |
| saysExact | 34976 | 1 | — | 0550-export.js |
| keptValueOk | 34977 | 1 | — | 0550-export.js |
| histDec | 34985 | 1 | — | 0550-export.js |
| histKindCell | 34993 | 1 | — | 0550-export.js |
| histValueCell | 35000 | 1 | — | 0550-export.js |
| histSolFits | 35003 | 9 | — | 0550-export.js |
| histValueFits | 35015 | 21 | — | 0550-export.js |
| histToolFromFile | 35040 | 15 | — | 0550-export.js |
| exprForm | 35059 | 1 | — | 0550-export.js |
| histKeyExpr | 35060 | 1 | — | 0550-export.js |
| histFromComma | 35062 | 7 | — | 0550-export.js |
| histFromFile | 35073 | 6 | — | 0550-export.js |
| histExprFromFile | 35082 | 4 | — | 0550-export.js |
| histMinute | 35088 | 1 | — | 0550-export.js |
| histFileSame | 35101 | 23 | — | 0550-export.js |
| histAnswerKey | 35127 | 6 | — | 0550-export.js |
| histSameLine | 35136 | 2 | — | 0550-export.js |
| renumberRead | 35142 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35157 | 6 | — | 0550-export.js |
| parseHistoryFile | 35164 | 91 | — | 0550-export.js |
| histCsvKey | 35280 | 1 | — | 0550-export.js |
| readHistoryFile | 35289 | 85 | histPinned | 0550-export.js |
| historyFileText | 35378 | 1 | — | 0550-export.js |
| exportHistory | 35381 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35412 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35417 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35425 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35435 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35441 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35450 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35468 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35498 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35521 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35528 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35563 | 7 | — | 0570-back-pause.js |
| resetKeys | 35574 | 5 | — | 0570-back-pause.js |
| resetSheet | 35579 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35604 | 12 | — | 0570-back-pause.js |
| undoReady | 35618 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35622 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35624 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35627 | 7 | — | 0570-back-pause.js |
| resetAll | 35634 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35664 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35673 | 23 | — | 0570-back-pause.js |
| defsOf | 35696 | 1 | — | 0570-back-pause.js |
| namesGone | 35698 | 10 | — | 0570-back-pause.js |
| putBackLater | 35711 | 7 | — | 0570-back-pause.js |
| lostSheet | 35720 | 10 | — | 0570-back-pause.js |
| resetUndo | 35730 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35791 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35800 | 4 | — | 0570-back-pause.js |
| plainObj | 35804 | 1 | — | 0570-back-pause.js |
| keptInner | 35806 | 1 | — | 0570-back-pause.js |
| nameOk | 35808 | 1 | — | 0570-back-pause.js |
| textOk | 35809 | 1 | — | 0570-back-pause.js |
| defVarOk | 35810 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35811 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35814 | 2 | — | 0570-back-pause.js |
| backupValue | 35817 | 57 | — | 0570-back-pause.js |
| backupCheck | 35877 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35926 | 4 | — | 0570-back-pause.js |
| utf8Size | 35951 | 10 | — | 0570-back-pause.js |
| megabytes | 35961 | 1 | — | 0570-back-pause.js |
| groupedInt | 35962 | 1 | — | 0570-back-pause.js |
| backupOver | 35964 | 35 | — | 0570-back-pause.js |
| backupData | 36000 | 24 | — | 0570-back-pause.js |
| backupExport | 36024 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36061 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36075 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36093 | 13 | — | 0570-back-pause.js |
| backupArrived | 36107 | 7 | — | 0570-back-pause.js |
| backupSheet | 36115 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36145 | 1 | — | 0570-back-pause.js |
| defineEach | 36147 | 12 | — | 0570-back-pause.js |
| backupApply | 36159 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36210 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36211 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36244 | 3 | — | 0580-boot.js |
| activeSkin | 36247 | 1 | — | 0580-boot.js |
| skinFace | 36249 | 6 | — | 0580-boot.js |
| openSettingAt | 36256 | 8 | — | 0580-boot.js |
| openThemes | 36265 | 5 | — | 0580-boot.js |
| closeSkinTip | 36275 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36276 | 21 | skinTip | 0580-boot.js |
| tellBars | 36300 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36310 | 7 | — | 0580-boot.js |
| addKeyHint | 36318 | 4 | — | 0580-boot.js |
| syncKeyHints | 36322 | 6 | — | 0580-boot.js |
| fitKeyHints | 36330 | 13 | — | 0580-boot.js |
| applyTheme | 36344 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36375 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36399 | 20 | — | 0580-boot.js |
| chooseLanguage | 36422 | 5 | — | 0580-boot.js |
| langAutoLabel | 36428 | 5 | — | 0580-boot.js |
| langAutoNote | 36433 | 1 | — | 0580-boot.js |
| setLanguage | 36434 | 25 | — | 0580-boot.js |
| boot | 36483 | 28 | — | 0580-boot.js |
| startupMark | 36516 | 8 | — | 0580-boot.js |
| startEngine | 36524 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
