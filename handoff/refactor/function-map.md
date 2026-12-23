# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,583、ページの関数の一番上の関数 1,618、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22727 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30584 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29618 | 666 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24114 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5019 | 261 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22471 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25550 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27494 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13351 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34102 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16281 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24766 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21557 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32347 | 193 | tools | 0480-tools-1.js |
| openWhole | 8750 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18875 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31322 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20550 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19641 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16504 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21349 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29218 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11092 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32098 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17067 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25890 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16026 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4498 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15779 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14054 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11253 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1721 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2713 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27728 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1588 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10480 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1728 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2218 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2454 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26060 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7879 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2678 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26188 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29491 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1725 | 47 | 2 | keepLine, releaseKept |
| histSel | 1703 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1730 | 7 | 2 | liveCell, liveCellOff |
| page | 2012 | 7 | 2 | setPage, settingsChanged |
| sugData | 12173 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1705 | 5 | 2 | memAdd, memOp |
| backupTip | 36211 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1703 | 4 | 2 | closeNews, showNews |
| fromBand | 1731 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 4988 | 4 | 2 | commit, commitWork |
| ansLater | 558 | 3 | 2 | ansAgain, ansBack |
| committing | 4988 | 3 | 2 | commit, commitWork |
| skinTip | 36276 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1703 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1730 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1801 | 2 | 2 | autoFold, foldKeys |
| refitT | 777 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 858 | 1 | 2 | openSettings, saveSettings |
| livePending | 1729 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4988 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11630 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12173 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34923 | 1 | 2 | clearHistImport, importHistory |
| S | 826 | 81 | 1 | openSettings |
| NF | 897 | 44 | 1 | applyNumFmt |
| commaMode | 897 | 35 | 1 | applyNumFmt |
| engineReady | 3275 | 11 | 1 | startEngine |
| ansNos | 1605 | 9 | 1 | setAnsNos |
| PRO | 1154 | 6 | 1 | proChanged |
| keysFolded | 2262 | 6 | 1 | foldKeys |
| dualKeys | 2218 | 5 | 1 | applyDualKeys |
| histTouching | 1744 | 4 | 1 | histTouchEnd |
| rpnKeys | 2171 | 4 | 1 | buildKeypad |
| digitsSeen | 26932 | 4 | 1 | digitsMark |
| histReveal | 1734 | 3 | 1 | revealHistLine |
| pinch | 1861 | 3 | 1 | bindPinch |
| engineName | 34436 | 3 | 1 | startEngine |
| toastTimer | 348 | 2 | 1 | toast |
| ansFromPage | 568 | 2 | 1 | setAnsFromPage |
| liveRes | 1729 | 2 | 1 | showPreview |
| progEl | 2390 | 2 | 1 | progBand |
| previewTimer | 3275 | 2 | 1 | exprChanged |
| busyTimer | 4988 | 2 | 1 | commitWork |
| flashTimer | 5301 | 2 | 1 | flashRecorded |
| heldTimer | 379 | 1 | 1 | heldNote |
| fitScales | 777 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 333 | 1 | — | 0020-helpers.js |
| trf | 336 | 1 | — | 0020-helpers.js |
| debounce | 341 | 1 | — | 0020-helpers.js |
| vibrate | 342 | 1 | — | 0020-helpers.js |
| own | 346 | 1 | — | 0020-helpers.js |
| toast | 351 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 380 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 385 | 4 | — | 0020-helpers.js |
| copyText | 391 | 4 | — | 0020-helpers.js |
| openUrl | 395 | 4 | — | 0020-helpers.js |
| manualLang | 409 | 1 | — | 0020-helpers.js |
| manualUrl | 410 | 1 | — | 0020-helpers.js |
| manualPdf | 411 | 1 | — | 0020-helpers.js |
| loadManual | 412 | 11 | — | 0020-helpers.js |
| openManualWeb | 424 | 4 | — | 0020-helpers.js |
| openManual | 429 | 13 | — | 0020-helpers.js |
| renderManual | 442 | 32 | — | 0020-helpers.js |
| manualGo | 474 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 574 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 755 | 1 | — | 0040-settings.js |
| clampText | 756 | 1 | — | 0040-settings.js |
| textFactor | 757 | 1 | — | 0040-settings.js |
| textScale | 758 | 1 | — | 0040-settings.js |
| histScale | 759 | 1 | — | 0040-settings.js |
| wrapMode | 767 | 1 | — | 0040-settings.js |
| wrapChars | 768 | 1 | — | 0040-settings.js |
| applyWrap | 769 | 5 | — | 0040-settings.js |
| applyTextSize | 778 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 794 | 5 | refitT | 0040-settings.js |
| setTextFactor | 801 | 8 | — | 0040-settings.js |
| saveSettings | 859 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 879 | 4 | — | 0050-number-format.js |
| localeFormat | 886 | 11 | — | 0050-number-format.js |
| groupLike | 904 | 14 | — | 0050-number-format.js |
| applyNumFmt | 919 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 951 | 14 | — | 0050-number-format.js |
| isDigit | 965 | 1 | — | 0050-number-format.js |
| ungroupDots | 971 | 5 | — | 0050-number-format.js |
| toInternal | 976 | 10 | — | 0050-number-format.js |
| basedPoint | 987 | 1 | — | 0050-number-format.js |
| toDisplay | 990 | 1 | — | 0050-number-format.js |
| answerDisplay | 992 | 1 | — | 0050-number-format.js |
| withSigns | 993 | 9 | — | 0050-number-format.js |
| mathSource | 1019 | 13 | — | 0050-number-format.js |
| commaMath | 1033 | 17 | — | 0050-number-format.js |
| decSign | 1051 | 1 | — | 0050-number-format.js |
| digitSpaces | 1063 | 23 | — | 0050-number-format.js |
| groupedRun | 1089 | 11 | — | 0050-number-format.js |
| barsProblem | 1103 | 5 | — | 0050-number-format.js |
| formatProblem | 1109 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1155 | 8 | — | 0060-pro.js |
| proOffered | 1163 | 1 | — | 0060-pro.js |
| hasPro | 1164 | 1 | — | 0060-pro.js |
| proGate | 1235 | 6 | — | 0060-pro.js |
| maxPrecision | 1241 | 1 | — | 0060-pro.js |
| try3dLeft | 1251 | 4 | — | 0060-pro.js |
| can3d | 1255 | 1 | — | 0060-pro.js |
| may3d | 1257 | 1 | — | 0060-pro.js |
| open3dOk | 1259 | 6 | — | 0060-pro.js |
| startTry3d | 1265 | 6 | — | 0060-pro.js |
| endTry3d | 1272 | 7 | — | 0060-pro.js |
| showTry3d | 1279 | 1 | — | 0060-pro.js |
| trycadLeft | 1284 | 1 | — | 0060-pro.js |
| trycadMark | 1288 | 1 | — | 0060-pro.js |
| trycadWasOn | 1289 | 1 | — | 0060-pro.js |
| cadOk | 1290 | 12 | — | 0060-pro.js |
| endTrycad | 1302 | 6 | — | 0060-pro.js |
| left3d | 1310 | 6 | — | 0060-pro.js |
| reviewApi | 1340 | 4 | — | 0060-pro.js |
| reviewRec | 1344 | 1 | — | 0060-pro.js |
| installTime | 1352 | 6 | — | 0060-pro.js |
| reviewWhy | 1359 | 22 | — | 0060-pro.js |
| reviewMoment | 1382 | 6 | — | 0060-pro.js |
| askReview | 1388 | 6 | — | 0060-pro.js |
| reviewNote | 1394 | 1 | — | 0060-pro.js |
| noteUse | 1400 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1405 | 9 | — | 0060-pro.js |
| reviewDone | 1415 | 7 | — | 0060-pro.js |
| decimalsOnly | 1429 | 1 | — | 0060-pro.js |
| optsFor | 1430 | 4 | — | 0060-pro.js |
| addNotes | 1437 | 4 | — | 0060-pro.js |
| exactBeside | 1444 | 4 | — | 0060-pro.js |
| plainerForms | 1448 | 17 | — | 0060-pro.js |
| engineOpts | 1465 | 7 | — | 0060-pro.js |
| timeLimit | 1495 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1513 | 14 | — | 0070-history.js |
| histLineCheck | 1553 | 16 | — | 0070-history.js |
| validAnsNo | 1569 | 1 | — | 0070-history.js |
| histNoOf | 1587 | 1 | — | 0070-history.js |
| numberLines | 1590 | 6 | histNo | 0070-history.js |
| ansSkip | 1604 | 1 | — | 0070-history.js |
| setAnsNos | 1613 | 4 | ansNos | 0070-history.js |
| ansOf | 1619 | 13 | — | 0070-history.js |
| ansFollowHistory | 1634 | 12 | — | 0070-history.js |
| ansNowIndex | 1647 | 6 | — | 0070-history.js |
| ansNowAt | 1654 | 6 | — | 0070-history.js |
| toAsk | 1675 | 1 | — | 0070-history.js |
| askUses | 1676 | 16 | — | 0070-history.js |
| saveHistoryNow | 1693 | 1 | — | 0070-history.js |
| trimHistory | 1696 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1755 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1761 | 1 | — | 0080-elements-1.js |
| histUser | 1762 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1763 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1789 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1804 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1815 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1837 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1843 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1862 | 1 | — | 0080-elements-1.js |
| pinchApply | 1865 | 9 | — | 0080-elements-1.js |
| freezeLong | 1878 | 9 | — | 0080-elements-1.js |
| thawLong | 1887 | 1 | — | 0080-elements-1.js |
| bindPinch | 1888 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1998 | 1 | — | 0080-elements-1.js |
| makeKey | 2037 | 44 | — | 0080-elements-1.js |
| bindPress | 2084 | 26 | — | 0080-elements-1.js |
| openVarPop | 2113 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2127 | 1 | — | 0080-elements-1.js |
| symPage | 2131 | 23 | — | 0080-elements-1.js |
| symFields | 2155 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2172 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2220 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2243 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2244 | 12 | — | 0080-elements-1.js |
| foldKeys | 2263 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2279 | 35 | — | 0080-elements-1.js |
| setPage | 2314 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2327 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2340 | 9 | — | 0080-elements-1.js |
| progOn | 2360 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2361 | 4 | — | 0080-elements-1.js |
| progType | 2366 | 7 | — | 0080-elements-1.js |
| progInt | 2374 | 5 | — | 0080-elements-1.js |
| progParts | 2379 | 11 | — | 0080-elements-1.js |
| progBand | 2391 | 10 | progEl | 0080-elements-1.js |
| progSave | 2401 | 1 | — | 0080-elements-1.js |
| rpnClean | 2417 | 10 | — | 0080-elements-1.js |
| rpnItem | 2428 | 8 | — | 0080-elements-1.js |
| rpnLine | 2437 | 1 | — | 0080-elements-1.js |
| rpnFill | 2439 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2446 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2453 | 1 | — | 0080-elements-1.js |
| rpnSave | 2455 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2456 | 1 | — | 0080-elements-1.js |
| rpnKey | 2460 | 7 | — | 0080-elements-1.js |
| rpnArg | 2470 | 14 | — | 0080-elements-1.js |
| rpnWork | 2487 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2497 | 1 | — | 0080-elements-1.js |
| rpnTake | 2498 | 15 | — | 0080-elements-1.js |
| rpnOp | 2513 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2538 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2549 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2560 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2566 | 7 | — | 0080-elements-1.js |
| rpnShown | 2577 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2590 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2621 | 6 | — | 0080-elements-1.js |
| progRefresh | 2628 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2633 | 37 | — | 0080-elements-1.js |
| offerUndo | 2679 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2684 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2702 | 8 | — | 0080-elements-1.js |
| tgt | 2714 | 1 | — | 0080-elements-1.js |
| targetChanged | 2715 | 1 | — | 0080-elements-1.js |
| boxSelected | 2717 | 1 | — | 0080-elements-1.js |
| insert | 2718 | 32 | — | 0080-elements-1.js |
| naturalKey | 2755 | 17 | — | 0080-elements-1.js |
| naturalMove | 2774 | 11 | — | 0080-elements-1.js |
| mlOn | 2792 | 1 | — | 0080-elements-1.js |
| mlSetup | 2803 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2832 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2834 | 1 | — | 0080-elements-1.js |
| mlFromField | 2837 | 12 | — | 0080-elements-1.js |
| mlChanged | 2850 | 12 | — | 0080-elements-1.js |
| mlWords | 2863 | 5 | — | 0080-elements-1.js |
| mlTeX | 2873 | 15 | — | 0080-elements-1.js |
| mlInsert | 2889 | 11 | — | 0080-elements-1.js |
| mlAction | 2901 | 9 | — | 0080-elements-1.js |
| action | 2910 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3000 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3118 | 14 | — | 0080-elements-1.js |
| autosize | 3132 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3154 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3161 | 15 | — | 0080-elements-1.js |
| revealX | 3176 | 15 | — | 0080-elements-1.js |
| focusExpr | 3191 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3209 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3242 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3258 | 7 | — | 0090-elements-2.js |
| normalizeField | 3265 | 7 | — | 0090-elements-2.js |
| noteField | 3282 | 9 | — | 0090-elements-2.js |
| stepField | 3291 | 13 | — | 0090-elements-2.js |
| syncTyping | 3306 | 1 | — | 0090-elements-2.js |
| exprChanged | 3307 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3328 | 1 | — | 0090-elements-2.js |
| asRead | 3329 | 1 | — | 0090-elements-2.js |
| treeProblem | 3331 | 16 | — | 0090-elements-2.js |
| isOpen | 3348 | 1 | — | 0090-elements-2.js |
| updateMathView | 3352 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3382 | 8 | — | 0090-elements-2.js |
| mathMarks | 3393 | 9 | — | 0090-elements-2.js |
| naturalSource | 3405 | 8 | — | 0090-elements-2.js |
| revealAt | 3413 | 10 | — | 0090-elements-2.js |
| revealIn | 3424 | 5 | — | 0090-elements-2.js |
| inputNotes | 3461 | 74 | — | 0090-elements-2.js |
| withNotes | 3537 | 10 | — | 0090-elements-2.js |
| previewFor | 3549 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3574 | 9 | — | 0090-elements-2.js |
| previewRefs | 3586 | 9 | — | 0090-elements-2.js |
| runPreview | 3595 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3632 | 16 | — | 0090-elements-2.js |
| shownText | 3649 | 6 | — | 0090-elements-2.js |
| displayResult | 3655 | 6 | — | 0090-elements-2.js |
| copyResultText | 3663 | 5 | — | 0090-elements-2.js |
| latexOf | 3671 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3705 | 20 | — | 0090-elements-2.js |
| ungroupText | 3727 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3733 | 4 | — | 0090-elements-2.js |
| resultText | 3737 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3748 | 40 | — | 0090-elements-2.js |
| supText | 3801 | 1 | — | 0090-elements-2.js |
| topApprox | 3803 | 13 | — | 0090-elements-2.js |
| resultLines | 3817 | 7 | — | 0090-elements-2.js |
| hasUnits | 3825 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3831 | 7 | — | 0090-elements-2.js |
| numberNodes | 3841 | 41 | — | 0090-elements-2.js |
| plainInto | 3883 | 14 | — | 0090-elements-2.js |
| groupText | 3903 | 14 | — | 0090-elements-2.js |
| mathWords | 3921 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3985 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4016 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4053 | 7 | — | 0090-elements-2.js |
| showResult | 4060 | 20 | — | 0090-elements-2.js |
| showReply | 4080 | 1 | — | 0090-elements-2.js |
| fitLines | 4083 | 33 | — | 0090-elements-2.js |
| isMathWord | 4119 | 1 | — | 0090-elements-2.js |
| mathResult | 4122 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4262 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4263 | 6 | — | 0090-elements-2.js |
| localMessage | 4269 | 13 | — | 0090-elements-2.js |
| sayable | 4290 | 1 | — | 0090-elements-2.js |
| POLE | 4291 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4292 | 1 | — | 0090-elements-2.js |
| typedCall | 4294 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4298 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4309 | 1 | — | 0100-giac-1.js |
| casKind | 4313 | 4 | — | 0100-giac-1.js |
| lateReply | 4317 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4319 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4330 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4331 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4341 | 7 | — | 0100-giac-1.js |
| casHint | 4349 | 13 | — | 0100-giac-1.js |
| casLoad | 4365 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4369 | 9 | — | 0100-giac-1.js |
| casFailText | 4380 | 1 | — | 0100-giac-1.js |
| casPlain | 4387 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4388 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4393 | 6 | — | 0100-giac-1.js |
| casChecks | 4402 | 1 | — | 0100-giac-1.js |
| casSame | 4403 | 1 | — | 0100-giac-1.js |
| casClose | 4403 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4404 | 1 | — | 0100-giac-1.js |
| casCheck | 4404 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4411 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4441 | 21 | — | 0100-giac-1.js |
| casAngled | 4467 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4473 | 12 | — | 0100-giac-1.js |
| casSigned | 4488 | 9 | — | 0100-giac-1.js |
| casTry | 4498 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4644 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4667 | 64 | — | 0100-giac-1.js |
| whyNone | 4732 | 6 | — | 0100-giac-1.js |
| topArgs | 4739 | 10 | — | 0100-giac-1.js |
| orderNote | 4751 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4754 | 1 | — | 0100-giac-1.js |
| engineForm | 4755 | 1 | — | 0100-giac-1.js |
| exactAgain | 4766 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4777 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4815 | 15 | — | 0100-giac-1.js |
| quantityName | 4830 | 1 | — | 0100-giac-1.js |
| dimText | 4832 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4844 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4849 | 25 | — | 0100-giac-1.js |
| showPreview | 4882 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4894 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4895 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4896 | 36 | — | 0100-giac-1.js |
| inchHint | 4935 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4946 | 1 | — | 0100-giac-1.js |
| symbolNote | 4949 | 20 | — | 0100-giac-1.js |
| inchNote | 4969 | 11 | — | 0100-giac-1.js |
| cutMessage | 4981 | 6 | — | 0100-giac-1.js |
| commit | 5000 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5016 | 3 | — | 0100-giac-1.js |
| commitWork | 5019 | 261 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5295 | 1 | — | 0100-giac-1.js |
| keptStale | 5296 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5298 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5302 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5309 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5355 | 19 | — | 0100-giac-1.js |
| releaseKept | 5376 | 31 | kept | 0100-giac-1.js |
| keptCut | 5413 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5464 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5488 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5498 | 16 | — | 0100-giac-1.js |
| definitionMade | 5514 | 24 | — | 0100-giac-1.js |
| setInput | 5538 | 11 | — | 0100-giac-1.js |
| hasAns | 5555 | 1 | — | 0110-giac-2.js |
| ansResolved | 5556 | 14 | — | 0110-giac-2.js |
| ansAgain | 5575 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5599 | 7 | — | 0110-giac-2.js |
| announce | 5631 | 7 | — | 0110-giac-2.js |
| formBoxes | 5664 | 1 | — | 0110-giac-2.js |
| cfRow | 5666 | 1 | — | 0110-giac-2.js |
| cfCol | 5667 | 1 | — | 0110-giac-2.js |
| cfOp | 5668 | 1 | — | 0110-giac-2.js |
| cfBig | 5669 | 1 | — | 0110-giac-2.js |
| cfT | 5670 | 1 | — | 0110-giac-2.js |
| cfLbl | 5671 | 1 | — | 0110-giac-2.js |
| textWidth | 5771 | 1 | — | 0110-giac-2.js |
| cfTeX | 5773 | 1 | — | 0110-giac-2.js |
| renderTeX | 5774 | 4 | — | 0110-giac-2.js |
| scanBox | 5782 | 11 | — | 0110-giac-2.js |
| boxText | 5794 | 5 | — | 0110-giac-2.js |
| isName | 5799 | 1 | — | 0110-giac-2.js |
| asUnknown | 5802 | 5 | — | 0110-giac-2.js |
| formUnknown | 5810 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5812 | 9 | — | 0110-giac-2.js |
| formVar | 5822 | 5 | — | 0110-giac-2.js |
| formValue | 5827 | 10 | — | 0110-giac-2.js |
| eqNames | 5838 | 4 | — | 0110-giac-2.js |
| countEq | 5842 | 1 | — | 0110-giac-2.js |
| formProblems | 5844 | 36 | — | 0110-giac-2.js |
| formMissing | 5881 | 9 | — | 0110-giac-2.js |
| openForm | 5891 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6014 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6076 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6100 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6150 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6154 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6189 | 7 | — | 0110-giac-2.js |
| showCellPos | 6196 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6201 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6229 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6239 | 1 | — | 0110-giac-2.js |
| buildEquations | 6240 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6274 | 2 | — | 0110-giac-2.js |
| removeEquation | 6276 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6287 | 6 | — | 0110-giac-2.js |
| eqSide | 6294 | 5 | — | 0110-giac-2.js |
| solveExpr | 6299 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6313 | 4 | — | 0110-giac-2.js |
| closeForm | 6317 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6329 | 4 | — | 0110-giac-2.js |
| focusBox | 6336 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6345 | 11 | — | 0110-giac-2.js |
| formEnter | 6359 | 17 | — | 0110-giac-2.js |
| formChanged | 6376 | 68 | — | 0110-giac-2.js |
| revealResult | 6448 | 14 | — | 0110-giac-2.js |
| formInsert | 6463 | 17 | — | 0110-giac-2.js |
| formCalculate | 6480 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6513 | 8 | — | 0110-giac-2.js |
| formRestore | 6521 | 8 | — | 0110-giac-2.js |
| formRemember | 6530 | 19 | — | 0110-giac-2.js |
| keepDraft | 6552 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6557 | 5 | — | 0110-giac-2.js |
| formStep | 6563 | 14 | — | 0110-giac-2.js |
| formClear | 6577 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6588 | 23 | — | 0110-giac-2.js |
| matrixCells | 6612 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6622 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6635 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6652 | 11 | — | 0110-giac-2.js |
| pasteValue | 6665 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6673 | 10 | — | 0110-giac-2.js |
| pastedValues | 6684 | 12 | — | 0110-giac-2.js |
| pasteText | 6698 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6704 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6771 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6780 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6809 | 27 | — | 0110-giac-2.js |
| parseBlock | 6836 | 17 | — | 0110-giac-2.js |
| formPaste | 6853 | 42 | — | 0110-giac-2.js |
| splitTop | 6897 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6908 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6951 | 9 | — | 0110-giac-2.js |
| hasX | 6966 | 1 | — | 0110-giac-2.js |
| r6 | 6967 | 1 | — | 0110-giac-2.js |
| eqVars | 6968 | 4 | — | 0110-giac-2.js |
| formGraphable | 6972 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6992 | 12 | — | 0110-giac-2.js |
| around | 7004 | 1 | — | 0110-giac-2.js |
| pairText | 7005 | 1 | — | 0110-giac-2.js |
| formGraph | 7006 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7090 | 11 | — | 0120-giac-3.js |
| plotSystem | 7102 | 15 | — | 0120-giac-3.js |
| matrixRows | 7128 | 15 | — | 0120-giac-3.js |
| graphRoute | 7143 | 39 | — | 0120-giac-3.js |
| graphOf | 7182 | 23 | — | 0120-giac-3.js |
| graphLabel | 7206 | 2 | — | 0120-giac-3.js |
| plottable | 7213 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7222 | 1 | — | 0120-giac-3.js |
| beforeClose | 7224 | 4 | — | 0120-giac-3.js |
| selectBox | 7230 | 17 | — | 0120-giac-3.js |
| firstPart | 7249 | 1 | — | 0120-giac-3.js |
| referenceParts | 7263 | 1 | — | 0120-giac-3.js |
| referenceText | 7264 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7265 | 1 | — | 0120-giac-3.js |
| lineRefs | 7267 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7268 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7295 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7297 | 20 | — | 0120-giac-3.js |
| putAns | 7320 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7331 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7333 | 1 | — | 0120-giac-3.js |
| rowValue | 7364 | 8 | — | 0120-giac-3.js |
| insertText | 7375 | 1 | — | 0120-giac-3.js |
| wrapValue | 7376 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7379 | 7 | — | 0120-giac-3.js |
| roundHowText | 7387 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7393 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7399 | 1 | — | 0120-giac-3.js |
| sureZeros | 7404 | 5 | — | 0120-giac-3.js |
| farFrom | 7410 | 8 | — | 0120-giac-3.js |
| halfUlp | 7419 | 1 | — | 0120-giac-3.js |
| keptValue | 7427 | 7 | — | 0120-giac-3.js |
| applyUnc | 7436 | 1 | — | 0120-giac-3.js |
| settlePM | 7441 | 1 | — | 0120-giac-3.js |
| settleUnc | 7446 | 22 | — | 0120-giac-3.js |
| pmRight | 7485 | 1 | — | 0120-giac-3.js |
| lossKind | 7486 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7501 | 1 | — | 0120-giac-3.js |
| lossFound | 7504 | 18 | — | 0120-giac-3.js |
| settleLoss | 7524 | 34 | — | 0120-giac-3.js |
| lossPreview | 7560 | 6 | — | 0120-giac-3.js |
| decParts | 7568 | 1 | — | 0120-giac-3.js |
| sigDigits | 7570 | 1 | — | 0120-giac-3.js |
| roundSig | 7572 | 1 | — | 0120-giac-3.js |
| decAgree | 7574 | 1 | — | 0120-giac-3.js |
| curPrecision | 7576 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7580 | 1 | — | 0120-giac-3.js |
| ansBack | 7596 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7614 | 1 | — | 0120-giac-3.js |
| bigGet | 7620 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7623 | 1 | — | 0120-giac-3.js |
| bigTried | 7624 | 1 | — | 0120-giac-3.js |
| hpGet | 7625 | 1 | — | 0120-giac-3.js |
| selUnc | 7629 | 5 | — | 0120-giac-3.js |
| lineUsable | 7635 | 1 | — | 0120-giac-3.js |
| refApprox | 7637 | 6 | — | 0120-giac-3.js |
| refineRefs | 7647 | 36 | — | 0120-giac-3.js |
| askExact | 7689 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7697 | 10 | — | 0120-giac-3.js |
| knowSure | 7709 | 26 | — | 0120-giac-3.js |
| sureRefs | 7736 | 1 | — | 0120-giac-3.js |
| lineAgain | 7742 | 1 | — | 0120-giac-3.js |
| ungrouped | 7743 | 1 | — | 0120-giac-3.js |
| bigExact | 7744 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7785 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7797 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7803 | 4 | — | 0120-giac-3.js |
| insertResult | 7808 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7846 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7855 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7857 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7863 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7864 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7872 | 1 | — | 0120-giac-3.js |
| renderHistory | 7880 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7919 | 4 | — | 0120-giac-3.js |
| drawOlder | 7923 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7938 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7942 | 12 | — | 0120-giac-3.js |
| historyItem | 7955 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8018 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8044 | 16 | — | 0120-giac-3.js |
| oneItems | 8066 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8067 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8068 | 11 | — | 0120-giac-3.js |
| oneLines | 8079 | 14 | — | 0120-giac-3.js |
| edgeFade | 8095 | 6 | — | 0120-giac-3.js |
| fadeSel | 8105 | 1 | — | 0120-giac-3.js |
| fadesIn | 8106 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8119 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8128 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8154 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8205 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8206 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8214 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8248 | 93 | — | 0120-giac-3.js |
| functionOfX | 8344 | 8 | — | 0120-giac-3.js |
| outerParens | 8353 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8372 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8431 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8441 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8451 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8464 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8468 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8480 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8482 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8495 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8498 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8518 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8524 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8525 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8532 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8562 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8563 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8567 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8585 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8703 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8750 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8936 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8998 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9030 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9051 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10165 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10179 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10182 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10188 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10189 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10206 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10210 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10211 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10223 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10233 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10295 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10335 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10464 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10506 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10513 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10514 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10526 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10527 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10528 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10529 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10535 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10561 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10569 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10635 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10677 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10686 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10695 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10704 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10714 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10728 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10744 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10749 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10761 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10762 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10764 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10767 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10773 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10786 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10787 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10789 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10796 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10814 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10825 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10830 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10844 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10859 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10873 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10874 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 10923 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10925 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10968 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10986 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10994 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11015 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11016 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 11028 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11044 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11078 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11092 | 152 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11245 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11254 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11272 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11281 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11302 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11308 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11329 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11335 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11345 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11360 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11392 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11397 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11436 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11465 | 17 | — | 0150-a-line-of-the.js |
| panel | 11484 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11529 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11602 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11610 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11631 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11636 | 14 | — | 0160-examples.js |
| runStarter | 11650 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11660 | 1 | — | 0160-examples.js |
| useExample | 11802 | 5 | — | 0160-examples.js |
| openExamples | 11807 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11841 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11876 | 7 | — | 0170-catalogs.js |
| catName | 11920 | 1 | — | 0170-catalogs.js |
| openCatalog | 12039 | 73 | — | 0170-catalogs.js |
| catalogRow | 12112 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12146 | 11 | — | 0170-catalogs.js |
| useItem | 12157 | 5 | — | 0170-catalogs.js |
| unitText | 12199 | 5 | — | 0170-catalogs.js |
| loadSugData | 12204 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12211 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12239 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12255 | 15 | — | 0170-catalogs.js |
| unitsIn | 12272 | 14 | — | 0170-catalogs.js |
| unitNote | 12286 | 1 | — | 0170-catalogs.js |
| conversionChips | 12321 | 13 | — | 0170-catalogs.js |
| nameChips | 12336 | 40 | — | 0170-catalogs.js |
| unitCategory | 12377 | 4 | — | 0170-catalogs.js |
| showSuggest | 12381 | 11 | — | 0170-catalogs.js |
| applySuggest | 12393 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12414 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12456 | 62 | — | 0170-catalogs.js |
| argContext | 12523 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12541 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12577 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12605 | 1 | — | 0180-plot.js |
| topParts | 12607 | 12 | — | 0180-plot.js |
| topEquals | 12620 | 9 | — | 0180-plot.js |
| polarText | 12630 | 1 | — | 0180-plot.js |
| lineItems | 12632 | 28 | — | 0180-plot.js |
| equal2dKey | 12664 | 1 | — | 0180-plot.js |
| equal2dFor | 12665 | 9 | — | 0180-plot.js |
| plotItems | 12674 | 7 | — | 0180-plot.js |
| itemDefines | 12684 | 1 | — | 0180-plot.js |
| boxKind | 12699 | 1 | — | 0180-plot.js |
| tRange | 12701 | 1 | — | 0180-plot.js |
| sampleCurve | 12703 | 27 | — | 0180-plot.js |
| marchCells | 12732 | 48 | — | 0180-plot.js |
| gridAxis | 12780 | 1 | — | 0180-plot.js |
| computeImplicit | 12782 | 50 | — | 0180-plot.js |
| implicitWindow | 12833 | 8 | — | 0180-plot.js |
| shownExpr | 12844 | 1 | — | 0180-plot.js |
| setItems | 12845 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12885 | 1 | — | 0190-sliders.js |
| sliderLetters | 12887 | 10 | — | 0190-sliders.js |
| withSliders | 12898 | 7 | — | 0190-sliders.js |
| sliderOf | 12908 | 9 | — | 0190-sliders.js |
| sliderSet | 12917 | 5 | — | 0190-sliders.js |
| sliderValues | 12922 | 5 | — | 0190-sliders.js |
| sliderShown | 12927 | 1 | — | 0190-sliders.js |
| sliderBox | 12930 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13058 | 22 | — | 0190-sliders.js |
| sliderGif | 13082 | 39 | — | 0190-sliders.js |
| frameWithBand | 13122 | 12 | — | 0190-sliders.js |
| closedCurve | 13136 | 6 | — | 0190-sliders.js |
| selfCrossings | 13148 | 35 | — | 0190-sliders.js |
| crossesItself | 13183 | 38 | — | 0190-sliders.js |
| overlapShare | 13224 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13260 | 1 | — | 0190-sliders.js |
| curveValue | 13261 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13277 | 23 | — | 0190-sliders.js |
| computeCurves | 13300 | 12 | — | 0190-sliders.js |
| curvesBox | 13313 | 8 | — | 0190-sliders.js |
| drawCurves | 13321 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13341 | 10 | — | 0190-sliders.js |
| openPlot | 13351 | 207 | — | 0190-sliders.js |
| openPlotWith | 13566 | 30 | — | 0190-sliders.js |
| askEngine | 13601 | 4 | — | 0190-sliders.js |
| askNumber | 13610 | 4 | — | 0190-sliders.js |
| askText | 13616 | 1 | — | 0190-sliders.js |
| withoutC | 13620 | 8 | — | 0190-sliders.js |
| applyPending | 13629 | 45 | — | 0190-sliders.js |
| compute | 13674 | 98 | — | 0190-sliders.js |
| autoView | 13772 | 50 | — | 0190-sliders.js |
| ctlRoom | 13823 | 4 | — | 0190-sliders.js |
| withoutRoom | 13828 | 5 | — | 0190-sliders.js |
| gifRoom | 13834 | 5 | — | 0190-sliders.js |
| niceStep | 13839 | 6 | — | 0190-sliders.js |
| engineNum | 13847 | 3 | — | 0190-sliders.js |
| fmt | 13851 | 7 | — | 0190-sliders.js |
| gridValues | 13860 | 8 | — | 0190-sliders.js |
| viewOk | 13869 | 4 | — | 0190-sliders.js |
| draw | 13873 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13984 | 27 | — | 0190-sliders.js |
| shortValue | 14013 | 10 | — | 0190-sliders.js |
| zoom | 14023 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14054 | 134 | — | 0190-sliders.js |
| showPoint | 14188 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14214 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14262 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14263 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14268 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14284 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14288 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14289 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14304 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14333 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14343 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14364 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14416 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14420 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14421 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14423 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14427 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14438 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14449 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14459 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14485 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14501 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14522 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14529 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14536 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14555 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14573 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14575 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14588 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14615 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14617 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14622 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14635 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14643 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14645 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14665 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14688 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14694 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14701 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14720 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14751 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14763 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14776 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14778 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14783 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14789 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14790 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14792 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14793 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14800 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14811 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14839 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14907 | 62 | — | 0230-area.js |
| syncAreaBox | 14970 | 8 | — | 0230-area.js |
| setAreaOpen | 14980 | 11 | — | 0230-area.js |
| revToggled | 14993 | 11 | — | 0230-area.js |
| revFailed | 15012 | 6 | — | 0230-area.js |
| revLit | 15018 | 1 | — | 0230-area.js |
| revTo3d | 15019 | 25 | — | 0230-area.js |
| revHint | 15046 | 13 | — | 0230-area.js |
| revReady | 15061 | 7 | — | 0230-area.js |
| buildShapes | 15072 | 27 | — | 0230-area.js |
| buildShapes2d | 15099 | 1 | — | 0230-area.js |
| drawShape2d | 15102 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15114 | 23 | — | 0230-area.js |
| areaG | 15137 | 1 | — | 0230-area.js |
| areaTyped | 15141 | 1 | — | 0230-area.js |
| areaPairChanged | 15142 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15214 | 16 | — | 0230-area.js |
| findCrossings | 15234 | 35 | — | 0230-area.js |
| crossingsOver | 15272 | 12 | — | 0230-area.js |
| niceNumber | 15286 | 14 | — | 0230-area.js |
| short | 15300 | 1 | — | 0230-area.js |
| numberPart | 15302 | 4 | — | 0230-area.js |
| splitRoots | 15307 | 8 | — | 0230-area.js |
| computeArea | 15318 | 11 | — | 0230-area.js |
| areaNotDrawn | 15330 | 10 | — | 0230-area.js |
| areaKey | 15341 | 4 | — | 0230-area.js |
| showAreaMode | 15345 | 7 | — | 0230-area.js |
| setAreaMode | 15352 | 11 | — | 0230-area.js |
| revealArea | 15364 | 9 | — | 0230-area.js |
| computeAreaOnly | 15374 | 75 | — | 0230-area.js |
| seriesY | 15451 | 11 | — | 0230-area.js |
| drawArea | 15462 | 88 | — | 0230-area.js |
| fmtK | 15551 | 5 | — | 0230-area.js |
| revState | 15557 | 4 | — | 0230-area.js |
| revUndoable | 15561 | 12 | — | 0230-area.js |
| revRestore | 15573 | 7 | — | 0230-area.js |
| revOpen | 15581 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15600 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15601 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15603 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15608 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15620 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15623 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15638 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15672 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15679 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15687 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15708 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15718 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15722 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15777 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15779 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15917 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15944 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16026 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16170 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16202 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16215 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16231 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16232 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16234 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16246 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16259 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16266 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16270 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16281 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16487 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16504 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16669 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16687 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16690 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16714 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16734 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16741 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16766 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16779 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16845 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16958 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16993 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17006 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17036 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17058 | 1 | — | 0260-volume.js |
| shapeTo3d | 17060 | 7 | — | 0260-volume.js |
| buildVolume3d | 17067 | 143 | — | 0260-volume.js |
| volumeAuto | 17212 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17224 | 6 | — | 0260-volume.js |
| drawSphere | 17232 | 26 | — | 0260-volume.js |
| clearVolume | 17259 | 8 | — | 0260-volume.js |
| setVolumeShade | 17269 | 15 | — | 0260-volume.js |
| solidNow | 17292 | 7 | — | 0260-volume.js |
| showSolidValues | 17299 | 17 | — | 0260-volume.js |
| solidRefresh | 17317 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17322 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17329 | 30 | — | 0260-volume.js |
| volumeSetup | 17360 | 10 | — | 0260-volume.js |
| realRegion | 17380 | 10 | — | 0260-volume.js |
| findRealRegion | 17390 | 58 | — | 0260-volume.js |
| signChanges | 17449 | 9 | — | 0260-volume.js |
| polar | 17458 | 1 | — | 0260-volume.js |
| regionExpr | 17461 | 6 | — | 0260-volume.js |
| regionNumeric | 17469 | 10 | — | 0260-volume.js |
| regionDigits | 17480 | 1 | — | 0260-volume.js |
| regionExact | 17486 | 1 | — | 0260-volume.js |
| regionIntegral | 17489 | 9 | — | 0260-volume.js |
| aboutValue | 17499 | 1 | — | 0260-volume.js |
| computeVolume | 17502 | 32 | — | 0260-volume.js |
| encOffer | 17537 | 9 | — | 0260-volume.js |
| computeSurface | 17548 | 64 | — | 0260-volume.js |
| encD | 17635 | 1 | — | 0260-volume.js |
| encGrid | 17637 | 5 | — | 0260-volume.js |
| encParts | 17643 | 22 | — | 0260-volume.js |
| encEdge | 17667 | 14 | — | 0260-volume.js |
| nearSimples | 17682 | 12 | — | 0260-volume.js |
| nearSimple | 17694 | 1 | — | 0260-volume.js |
| shiftSq | 17696 | 1 | — | 0260-volume.js |
| encValues | 17698 | 1 | — | 0260-volume.js |
| encRound | 17700 | 39 | — | 0260-volume.js |
| encRect | 17741 | 33 | — | 0260-volume.js |
| encSum | 17776 | 28 | — | 0260-volume.js |
| encNumeric | 17806 | 6 | — | 0260-volume.js |
| encText | 17813 | 12 | — | 0260-volume.js |
| encExpr | 17827 | 13 | — | 0260-volume.js |
| encIntegral | 17842 | 20 | — | 0260-volume.js |
| encRegion | 17865 | 34 | — | 0260-volume.js |
| computeEnclosed | 17900 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17990 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17991 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18004 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18016 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18037 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18039 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18139 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18212 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18229 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18229 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18231 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18238 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18253 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18261 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18267 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18301 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18311 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18323 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18407 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18413 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18422 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18494 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18496 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18505 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18530 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18561 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18627 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18647 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18660 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18671 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18672 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18678 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18728 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18729 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18735 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18759 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18768 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18799 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18806 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18809 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18816 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18834 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18838 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18862 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18869 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18874 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18875 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19059 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19072 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19122 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19130 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19146 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19180 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19198 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19199 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19206 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19212 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19224 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19229 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19244 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19263 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19284 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19334 | 10 | — | 0290-3d-plot-1.js |
| labText | 19345 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19348 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19349 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19360 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19375 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19380 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19399 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19414 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19443 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19445 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19447 | 1 | — | 0290-3d-plot-1.js |
| digits | 19449 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19459 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19463 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19470 | 29 | — | 0290-3d-plot-1.js |
| digText | 19500 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19509 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19511 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19513 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19517 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19529 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19609 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19618 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19634 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19641 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19814 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19841 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19870 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19891 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19903 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19916 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19929 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 19987 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19990 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20019 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20097 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20128 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20169 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20214 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20221 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20227 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20236 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20241 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20247 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20248 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20249 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20253 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20254 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20255 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20263 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20315 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20339 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20396 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20426 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20457 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20481 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20488 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20543 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20550 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20761 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20780 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20823 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20826 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20827 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20829 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20833 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20839 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20954 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21003 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21023 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21158 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21171 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21228 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21349 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21514 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21557 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21757 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21778 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21780 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21791 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21810 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21841 | 1 | — | 0310-3d-plot-3.js |
| pp | 21843 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21846 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21853 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21863 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21870 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21908 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21948 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21956 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21963 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21993 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21995 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22002 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22019 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22033 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22108 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22223 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22293 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22322 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22375 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22400 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22459 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22471 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22723 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22727 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23510 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23523 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23544 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23575 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23795 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23796 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23798 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23807 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23808 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23810 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23813 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23814 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23820 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23831 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23832 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23845 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23878 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23892 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23912 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23935 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23959 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23980 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23995 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24015 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24041 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24051 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24075 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24088 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24114 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24651 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24657 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24659 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24678 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24736 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24740 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24746 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24754 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24766 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24970 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24973 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24976 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24977 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24978 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25004 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25011 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25023 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25032 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25052 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25075 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25081 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25085 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25104 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25142 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25186 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25220 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25222 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25223 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25229 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25231 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25243 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25256 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25268 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25279 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25298 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25311 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25333 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25340 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25352 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25357 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25402 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25430 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25445 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25482 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25550 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25770 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25795 | 14 | — | 0380-user-definitions.js |
| noteNames | 25810 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25826 | 27 | — | 0380-user-definitions.js |
| renameDef | 25857 | 9 | — | 0380-user-definitions.js |
| defsNow | 25867 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25873 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25889 | 1 | — | 0380-user-definitions.js |
| openDefs | 25890 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26034 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26042 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26061 | 9 | — | 0390-exchange-rates.js |
| openRates | 26070 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26104 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26114 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26115 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26124 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26135 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26145 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26189 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26210 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26222 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26235 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26248 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26249 | 28 | — | 0400-history-search-selection.js |
| selKey | 26282 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26283 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26307 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26332 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26340 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26369 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26377 | 12 | — | 0400-history-search-selection.js |
| selMore | 26389 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26462 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26467 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26479 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26480 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26496 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26505 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26530 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26555 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26569 | 7 | — | 0410-memory-keys.js |
| showMemory | 26576 | 9 | — | 0410-memory-keys.js |
| memOp | 26591 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26608 | 3 | — | 0410-memory-keys.js |
| memAdd | 26611 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26666 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26671 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26688 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26698 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26704 | 5 | — | 0420-what-is-new.js |
| closeNews | 26711 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26712 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26763 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26786 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26787 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26790 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26801 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26803 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26832 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26842 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26847 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26856 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26906 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26908 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26924 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26933 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26942 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26960 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26982 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27000 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27009 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27026 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27029 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27035 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27044 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27054 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27065 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27089 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27110 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27111 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27125 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27131 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27137 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27152 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27256 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27263 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27291 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27297 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27306 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27313 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27320 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27322 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27328 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27333 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27338 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27339 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27340 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27349 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27354 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27365 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27372 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27396 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27399 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27416 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27447 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27454 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27457 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27460 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27464 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27475 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27494 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27713 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27731 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27733 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27741 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27744 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27753 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27760 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27767 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27795 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27796 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27800 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27812 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27826 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27888 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27921 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28009 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28022 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28055 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28119 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28121 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28159 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28166 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28168 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28169 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28171 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28171 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28173 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28175 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28178 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28182 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28182 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28184 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28185 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28186 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28188 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28190 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28203 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28207 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28208 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28212 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28271 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28281 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28291 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28389 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28463 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28512 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28586 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28626 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28632 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28690 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28697 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28699 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28719 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28720 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28721 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28723 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28726 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28727 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28773 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28788 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28792 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28798 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28804 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28850 | 1 | — | 0450-conversion.js |
| fuelFrom | 28851 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28854 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28873 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28875 | 5 | — | 0460-statistics-1.js |
| statNum | 28881 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28896 | 5 | — | 0460-statistics-1.js |
| statVal | 28905 | 4 | — | 0460-statistics-1.js |
| statPlain | 28917 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28928 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28940 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28952 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28965 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28972 | 4 | — | 0460-statistics-1.js |
| statMedian | 28982 | 1 | — | 0460-statistics-1.js |
| statSum | 28986 | 5 | — | 0460-statistics-1.js |
| statOne | 28992 | 17 | — | 0460-statistics-1.js |
| allSame | 29012 | 1 | — | 0460-statistics-1.js |
| statLine | 29015 | 17 | — | 0460-statistics-1.js |
| statR2 | 29034 | 10 | — | 0460-statistics-1.js |
| statModels | 29045 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29164 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29174 | 14 | — | 0460-statistics-1.js |
| slipKey | 29216 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29218 | 155 | — | 0460-statistics-1.js |
| importDecode | 29388 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29405 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29426 | 7 | — | 0460-statistics-1.js |
| importParse | 29434 | 33 | — | 0460-statistics-1.js |
| importFailText | 29467 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29478 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29493 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29568 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29592 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29598 | 2 | — | 0460-statistics-1.js |
| noteWord | 29602 | 1 | — | 0460-statistics-1.js |
| noteUses | 29604 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29618 | 666 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30289 | 9 | — | 0460-statistics-1.js |
| DISTS | 30299 | 7 | — | 0460-statistics-1.js |
| distCheck | 30308 | 7 | — | 0460-statistics-1.js |
| distPdf | 30316 | 14 | — | 0460-statistics-1.js |
| distMoments | 30351 | 7 | — | 0470-statistics-2.js |
| distRange | 30358 | 8 | — | 0470-statistics-2.js |
| distExpr | 30372 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30389 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30432 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30460 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30476 | 8 | — | 0470-statistics-2.js |
| tickNum | 30484 | 1 | — | 0470-statistics-2.js |
| binStep | 30488 | 10 | — | 0470-statistics-2.js |
| statPoly | 30499 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30520 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30522 | 1 | — | 0470-statistics-2.js |
| statsNow | 30528 | 1 | — | 0470-statistics-2.js |
| statsWith | 30535 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30547 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30570 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30584 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31322 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31709 | 1 | — | 0480-tools-1.js |
| toolMatches | 31710 | 6 | — | 0480-tools-1.js |
| toolTexts | 31721 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31734 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31743 | 4 | — | 0480-tools-1.js |
| toolMoment | 31752 | 1 | — | 0480-tools-1.js |
| toolCopy | 31753 | 1 | — | 0480-tools-1.js |
| toolKeep | 31754 | 1 | — | 0480-tools-1.js |
| toolMemo | 31756 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31757 | 1 | — | 0480-tools-1.js |
| itApi | 31758 | 8 | — | 0480-tools-1.js |
| loadCAD | 31767 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31773 | 4 | — | 0480-tools-1.js |
| cadApi | 31777 | 12 | — | 0480-tools-1.js |
| openCAD | 31789 | 4 | — | 0480-tools-1.js |
| pickCad | 31795 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31820 | 8 | — | 0480-tools-1.js |
| cadArrived | 31828 | 26 | — | 0480-tools-1.js |
| loadAR | 31855 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31858 | 4 | — | 0480-tools-1.js |
| arApi | 31864 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31871 | 3 | — | 0480-tools-1.js |
| loadTech | 31877 | 4 | — | 0480-tools-1.js |
| jsonOf | 31881 | 1 | — | 0480-tools-1.js |
| techApi | 31882 | 23 | — | 0480-tools-1.js |
| openTech | 31905 | 3 | — | 0480-tools-1.js |
| addToolLine | 31910 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31924 | 1 | — | 0480-tools-1.js |
| itKindOf | 31929 | 15 | — | 0480-tools-1.js |
| itWork | 31944 | 4 | — | 0480-tools-1.js |
| itPreview | 31949 | 8 | — | 0480-tools-1.js |
| itCommit | 31958 | 8 | — | 0480-tools-1.js |
| updateItBand | 31969 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31985 | 3 | — | 0480-tools-1.js |
| useTool | 31988 | 11 | — | 0480-tools-1.js |
| toolRow | 31999 | 5 | — | 0480-tools-1.js |
| openTools | 32004 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32070 | 2 | — | 0480-tools-1.js |
| PV | 32073 | 23 | — | 0480-tools-1.js |
| PHYS | 32098 | 144 | — | 0480-tools-1.js |
| sigDigits | 32243 | 8 | — | 0480-tools-1.js |
| sigRound | 32253 | 13 | — | 0480-tools-1.js |
| unitShow | 32267 | 1 | — | 0480-tools-1.js |
| supNum | 32268 | 1 | — | 0480-tools-1.js |
| unitDim | 32271 | 8 | — | 0480-tools-1.js |
| closedExpr | 32282 | 1 | — | 0480-tools-1.js |
| physValue | 32283 | 15 | — | 0480-tools-1.js |
| physParse | 32299 | 6 | — | 0480-tools-1.js |
| physSolve | 32306 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32347 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32548 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32549 | 1 | — | 0480-tools-1.js |
| prRng | 32552 | 5 | — | 0480-tools-1.js |
| prGcd | 32557 | 1 | — | 0480-tools-1.js |
| prQ | 32558 | 1 | — | 0480-tools-1.js |
| prQtext | 32559 | 1 | — | 0480-tools-1.js |
| prPoly | 32562 | 9 | — | 0480-tools-1.js |
| prMake | 32572 | 75 | — | 0480-tools-1.js |
| prSteps | 32648 | 1 | — | 0480-tools-1.js |
| prAsk | 32649 | 6 | — | 0480-tools-1.js |
| prAnswer | 32656 | 8 | — | 0480-tools-1.js |
| prParts | 32665 | 7 | — | 0480-tools-1.js |
| prJudge | 32673 | 23 | — | 0480-tools-1.js |
| prHint | 32697 | 11 | — | 0480-tools-1.js |
| prRedo | 32708 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32709 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32710 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32714 | 2 | — | 0480-tools-1.js |
| prIsIT | 32716 | 1 | — | 0480-tools-1.js |
| prSub | 32717 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32718 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32719 | 76 | — | 0480-tools-1.js |
| prAskIT | 32795 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32821 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32833 | 18 | — | 0480-tools-1.js |
| prHintIT | 32852 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32880 | 32 | — | 0480-tools-1.js |
| itGoName | 33028 | 6 | — | 0490-tools-2.js |
| itGo | 33034 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33039 | 23 | — | 0490-tools-2.js |
| openITIndex | 33062 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33076 | 13 | — | 0490-tools-2.js |
| prPrint | 33089 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33099 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33209 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33293 | 1 | — | 0490-tools-2.js |
| cardOf | 33302 | 1 | — | 0490-tools-2.js |
| levelName | 33303 | 1 | — | 0490-tools-2.js |
| openLearn | 33304 | 30 | — | 0490-tools-2.js |
| cardGraph | 33335 | 34 | — | 0490-tools-2.js |
| cardExample | 33373 | 18 | — | 0490-tools-2.js |
| cardSection | 33391 | 1 | — | 0490-tools-2.js |
| symLearned | 33408 | 1 | — | 0490-tools-2.js |
| symDictInto | 33409 | 26 | — | 0490-tools-2.js |
| symExample | 33439 | 7 | — | 0490-tools-2.js |
| symSlider | 33447 | 25 | — | 0490-tools-2.js |
| openSymCard | 33473 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33500 | 33 | — | 0490-tools-2.js |
| openCard | 33534 | 34 | — | 0490-tools-2.js |
| autoArgs | 33569 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33579 | 27 | — | 0490-tools-2.js |
| keyWhere | 33610 | 8 | — | 0490-tools-2.js |
| howShown | 33618 | 1 | — | 0490-tools-2.js |
| howGo | 33619 | 1 | — | 0490-tools-2.js |
| howRow | 33620 | 9 | — | 0490-tools-2.js |
| cardForLine | 33630 | 24 | — | 0490-tools-2.js |
| cardKeys | 33655 | 1 | — | 0490-tools-2.js |
| cardHow | 33660 | 7 | — | 0490-tools-2.js |
| lsE | 33668 | 1 | — | 0490-tools-2.js |
| lsS | 33669 | 1 | — | 0490-tools-2.js |
| ownText | 33671 | 1 | — | 0490-tools-2.js |
| lessonFill | 33682 | 10 | — | 0490-tools-2.js |
| prHow | 33694 | 1 | — | 0490-tools-2.js |
| unitSheet | 33697 | 10 | — | 0490-tools-2.js |
| newestLine | 33710 | 1 | — | 0490-tools-2.js |
| openToolId | 33711 | 1 | — | 0490-tools-2.js |
| open3dTry | 33712 | 7 | — | 0490-tools-2.js |
| needLine | 33719 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33720 | 36 | — | 0490-tools-2.js |
| openAppCard | 33756 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33775 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33780 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33788 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33800 | 8 | — | 0500-lists.js |
| openLists | 33808 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33818 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33885 | 2 | — | 0510-result-actions.js |
| copyActs | 33887 | 1 | — | 0510-result-actions.js |
| valueSheet | 33888 | 6 | — | 0510-result-actions.js |
| resultSheet | 33902 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33915 | 7 | — | 0510-result-actions.js |
| keepResult | 33929 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34102 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34307 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34344 | 11 | — | 0520-settings.js |
| fitBar | 34361 | 8 | — | 0520-settings.js |
| fitEntry | 34379 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34395 | 10 | — | 0520-settings.js |
| precisionSheet | 34406 | 14 | — | 0520-settings.js |
| cycle | 34420 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34446 | 5 | — | 0530-about.js |
| shareApp | 34452 | 6 | — | 0530-about.js |
| sendFeedback | 34460 | 9 | — | 0530-about.js |
| openAbout | 34469 | 51 | — | 0530-about.js |
| loadLicenses | 34521 | 10 | — | 0530-about.js |
| openLicenses | 34531 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34561 | 1 | — | 0540-pro.js |
| proPrompt | 34567 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34604 | 5 | — | 0540-pro.js |
| openTerms | 34612 | 1 | — | 0540-pro.js |
| cautionLine | 34618 | 4 | — | 0540-pro.js |
| joinSentences | 34623 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34628 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34640 | 1 | — | 0540-pro.js |
| PRO_LINE | 34642 | 24 | — | 0540-pro.js |
| PRO_INFO | 34667 | 32 | — | 0540-pro.js |
| proFeatures | 34703 | 7 | — | 0540-pro.js |
| proIco | 34733 | 6 | — | 0540-pro.js |
| freeFeatures | 34740 | 6 | — | 0540-pro.js |
| openPro | 34746 | 7 | — | 0540-pro.js |
| proStrip | 34757 | 18 | — | 0540-pro.js |
| fillPro | 34775 | 78 | — | 0540-pro.js |
| buyPro | 34853 | 4 | — | 0540-pro.js |
| restorePro | 34857 | 5 | — | 0540-pro.js |
| proChanged | 34863 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34879 | 30 | — | 0550-export.js |
| plainNumber | 34914 | 4 | — | 0550-export.js |
| clearHistImport | 34926 | 4 | histImport | 0550-export.js |
| importHistory | 34930 | 6 | histImport | 0550-export.js |
| csvContext | 34951 | 6 | — | 0550-export.js |
| readContext | 34957 | 13 | — | 0550-export.js |
| mapSnapshot | 34970 | 1 | — | 0550-export.js |
| fitFormOk | 34975 | 1 | — | 0550-export.js |
| histArith | 34976 | 1 | — | 0550-export.js |
| histValueOk | 34977 | 1 | — | 0550-export.js |
| saysExact | 34980 | 1 | — | 0550-export.js |
| keptValueOk | 34981 | 1 | — | 0550-export.js |
| histDec | 34989 | 1 | — | 0550-export.js |
| histKindCell | 34997 | 1 | — | 0550-export.js |
| histValueCell | 35004 | 1 | — | 0550-export.js |
| histSolFits | 35007 | 9 | — | 0550-export.js |
| histValueFits | 35019 | 21 | — | 0550-export.js |
| histToolFromFile | 35044 | 15 | — | 0550-export.js |
| withZeros | 35061 | 1 | — | 0550-export.js |
| histKeyExpr | 35062 | 1 | — | 0550-export.js |
| histFromComma | 35064 | 7 | — | 0550-export.js |
| histFromFile | 35075 | 6 | — | 0550-export.js |
| histExprFromFile | 35084 | 4 | — | 0550-export.js |
| histMinute | 35090 | 1 | — | 0550-export.js |
| histFileSame | 35103 | 23 | — | 0550-export.js |
| histAnswerKey | 35129 | 6 | — | 0550-export.js |
| histSameLine | 35138 | 2 | — | 0550-export.js |
| renumberRead | 35144 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35159 | 6 | — | 0550-export.js |
| parseHistoryFile | 35166 | 91 | — | 0550-export.js |
| histCsvKey | 35282 | 1 | — | 0550-export.js |
| readHistoryFile | 35291 | 85 | histPinned | 0550-export.js |
| historyFileText | 35380 | 1 | — | 0550-export.js |
| exportHistory | 35383 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35414 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35419 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35427 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35437 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35443 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35452 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35470 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35500 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35523 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35530 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35565 | 7 | — | 0570-back-pause.js |
| resetKeys | 35576 | 5 | — | 0570-back-pause.js |
| resetSheet | 35581 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35606 | 12 | — | 0570-back-pause.js |
| undoReady | 35620 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35624 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35626 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35629 | 7 | — | 0570-back-pause.js |
| resetAll | 35636 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35666 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35675 | 23 | — | 0570-back-pause.js |
| defsOf | 35698 | 1 | — | 0570-back-pause.js |
| namesGone | 35700 | 10 | — | 0570-back-pause.js |
| putBackLater | 35713 | 7 | — | 0570-back-pause.js |
| lostSheet | 35722 | 10 | — | 0570-back-pause.js |
| resetUndo | 35732 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35793 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35802 | 4 | — | 0570-back-pause.js |
| plainObj | 35806 | 1 | — | 0570-back-pause.js |
| keptInner | 35808 | 1 | — | 0570-back-pause.js |
| nameOk | 35810 | 1 | — | 0570-back-pause.js |
| textOk | 35811 | 1 | — | 0570-back-pause.js |
| defVarOk | 35812 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35813 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35816 | 2 | — | 0570-back-pause.js |
| backupValue | 35819 | 57 | — | 0570-back-pause.js |
| backupCheck | 35879 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35928 | 4 | — | 0570-back-pause.js |
| utf8Size | 35953 | 10 | — | 0570-back-pause.js |
| megabytes | 35963 | 1 | — | 0570-back-pause.js |
| groupedInt | 35964 | 1 | — | 0570-back-pause.js |
| backupOver | 35966 | 35 | — | 0570-back-pause.js |
| backupData | 36002 | 24 | — | 0570-back-pause.js |
| backupExport | 36026 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36063 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36077 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36095 | 13 | — | 0570-back-pause.js |
| backupArrived | 36109 | 7 | — | 0570-back-pause.js |
| backupSheet | 36117 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36147 | 1 | — | 0570-back-pause.js |
| defineEach | 36149 | 12 | — | 0570-back-pause.js |
| backupApply | 36161 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36212 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36213 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36246 | 3 | — | 0580-boot.js |
| activeSkin | 36249 | 1 | — | 0580-boot.js |
| skinFace | 36251 | 6 | — | 0580-boot.js |
| openSettingAt | 36258 | 8 | — | 0580-boot.js |
| openThemes | 36267 | 5 | — | 0580-boot.js |
| closeSkinTip | 36277 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36278 | 21 | skinTip | 0580-boot.js |
| tellBars | 36302 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36312 | 7 | — | 0580-boot.js |
| addKeyHint | 36320 | 4 | — | 0580-boot.js |
| syncKeyHints | 36324 | 6 | — | 0580-boot.js |
| fitKeyHints | 36332 | 13 | — | 0580-boot.js |
| applyTheme | 36346 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36377 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36401 | 20 | — | 0580-boot.js |
| chooseLanguage | 36424 | 5 | — | 0580-boot.js |
| langAutoLabel | 36430 | 5 | — | 0580-boot.js |
| langAutoNote | 36435 | 1 | — | 0580-boot.js |
| setLanguage | 36436 | 25 | — | 0580-boot.js |
| boot | 36485 | 28 | — | 0580-boot.js |
| startupMark | 36518 | 8 | — | 0580-boot.js |
| startEngine | 36526 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
