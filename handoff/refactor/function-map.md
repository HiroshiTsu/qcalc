# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,585、ページの関数の一番上の関数 1,617、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22726 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30588 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29622 | 666 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24113 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5018 | 261 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22470 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25549 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27493 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13350 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34104 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16280 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24765 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21556 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32349 | 193 | tools | 0480-tools-1.js |
| openWhole | 8749 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18874 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31326 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20549 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19640 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16503 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21348 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29222 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11091 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32102 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17066 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25889 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16025 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4497 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15778 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14053 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11252 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1720 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2712 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27727 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1587 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10479 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1727 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2217 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2453 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26059 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7878 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2677 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26187 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29495 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1724 | 47 | 2 | keepLine, releaseKept |
| histSel | 1702 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1729 | 7 | 2 | liveCell, liveCellOff |
| page | 2011 | 7 | 2 | setPage, settingsChanged |
| sugData | 12172 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1704 | 5 | 2 | memAdd, memOp |
| backupTip | 36213 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1702 | 4 | 2 | closeNews, showNews |
| fromBand | 1730 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 4987 | 4 | 2 | commit, commitWork |
| ansLater | 558 | 3 | 2 | ansAgain, ansBack |
| committing | 4987 | 3 | 2 | commit, commitWork |
| skinTip | 36278 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1702 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1729 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1800 | 2 | 2 | autoFold, foldKeys |
| refitT | 776 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 857 | 1 | 2 | openSettings, saveSettings |
| livePending | 1728 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4987 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11629 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12172 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34925 | 1 | 2 | clearHistImport, importHistory |
| S | 825 | 81 | 1 | openSettings |
| NF | 896 | 44 | 1 | applyNumFmt |
| commaMode | 896 | 35 | 1 | applyNumFmt |
| engineReady | 3274 | 11 | 1 | startEngine |
| ansNos | 1604 | 9 | 1 | setAnsNos |
| PRO | 1153 | 6 | 1 | proChanged |
| keysFolded | 2261 | 6 | 1 | foldKeys |
| dualKeys | 2217 | 5 | 1 | applyDualKeys |
| histTouching | 1743 | 4 | 1 | histTouchEnd |
| rpnKeys | 2170 | 4 | 1 | buildKeypad |
| digitsSeen | 26931 | 4 | 1 | digitsMark |
| histReveal | 1733 | 3 | 1 | revealHistLine |
| pinch | 1860 | 3 | 1 | bindPinch |
| engineName | 34438 | 3 | 1 | startEngine |
| toastTimer | 348 | 2 | 1 | toast |
| ansFromPage | 568 | 2 | 1 | setAnsFromPage |
| liveRes | 1728 | 2 | 1 | showPreview |
| progEl | 2389 | 2 | 1 | progBand |
| previewTimer | 3274 | 2 | 1 | exprChanged |
| busyTimer | 4987 | 2 | 1 | commitWork |
| flashTimer | 5300 | 2 | 1 | flashRecorded |
| heldTimer | 379 | 1 | 1 | heldNote |
| fitScales | 776 | 1 | 1 | applyTextSize |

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
| textMax | 754 | 1 | — | 0040-settings.js |
| clampText | 755 | 1 | — | 0040-settings.js |
| textFactor | 756 | 1 | — | 0040-settings.js |
| textScale | 757 | 1 | — | 0040-settings.js |
| histScale | 758 | 1 | — | 0040-settings.js |
| wrapMode | 766 | 1 | — | 0040-settings.js |
| wrapChars | 767 | 1 | — | 0040-settings.js |
| applyWrap | 768 | 5 | — | 0040-settings.js |
| applyTextSize | 777 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 793 | 5 | refitT | 0040-settings.js |
| setTextFactor | 800 | 8 | — | 0040-settings.js |
| saveSettings | 858 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 878 | 4 | — | 0050-number-format.js |
| localeFormat | 885 | 11 | — | 0050-number-format.js |
| groupLike | 903 | 14 | — | 0050-number-format.js |
| applyNumFmt | 918 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 950 | 14 | — | 0050-number-format.js |
| isDigit | 964 | 1 | — | 0050-number-format.js |
| ungroupDots | 970 | 5 | — | 0050-number-format.js |
| toInternal | 975 | 10 | — | 0050-number-format.js |
| basedPoint | 986 | 1 | — | 0050-number-format.js |
| toDisplay | 989 | 1 | — | 0050-number-format.js |
| answerDisplay | 991 | 1 | — | 0050-number-format.js |
| withSigns | 992 | 9 | — | 0050-number-format.js |
| mathSource | 1018 | 13 | — | 0050-number-format.js |
| commaMath | 1032 | 17 | — | 0050-number-format.js |
| decSign | 1050 | 1 | — | 0050-number-format.js |
| digitSpaces | 1062 | 23 | — | 0050-number-format.js |
| groupedRun | 1088 | 11 | — | 0050-number-format.js |
| barsProblem | 1102 | 5 | — | 0050-number-format.js |
| formatProblem | 1108 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1154 | 8 | — | 0060-pro.js |
| proOffered | 1162 | 1 | — | 0060-pro.js |
| hasPro | 1163 | 1 | — | 0060-pro.js |
| proGate | 1234 | 6 | — | 0060-pro.js |
| maxPrecision | 1240 | 1 | — | 0060-pro.js |
| try3dLeft | 1250 | 4 | — | 0060-pro.js |
| can3d | 1254 | 1 | — | 0060-pro.js |
| may3d | 1256 | 1 | — | 0060-pro.js |
| open3dOk | 1258 | 6 | — | 0060-pro.js |
| startTry3d | 1264 | 6 | — | 0060-pro.js |
| endTry3d | 1271 | 7 | — | 0060-pro.js |
| showTry3d | 1278 | 1 | — | 0060-pro.js |
| trycadLeft | 1283 | 1 | — | 0060-pro.js |
| trycadMark | 1287 | 1 | — | 0060-pro.js |
| trycadWasOn | 1288 | 1 | — | 0060-pro.js |
| cadOk | 1289 | 12 | — | 0060-pro.js |
| endTrycad | 1301 | 6 | — | 0060-pro.js |
| left3d | 1309 | 6 | — | 0060-pro.js |
| reviewApi | 1339 | 4 | — | 0060-pro.js |
| reviewRec | 1343 | 1 | — | 0060-pro.js |
| installTime | 1351 | 6 | — | 0060-pro.js |
| reviewWhy | 1358 | 22 | — | 0060-pro.js |
| reviewMoment | 1381 | 6 | — | 0060-pro.js |
| askReview | 1387 | 6 | — | 0060-pro.js |
| reviewNote | 1393 | 1 | — | 0060-pro.js |
| noteUse | 1399 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1404 | 9 | — | 0060-pro.js |
| reviewDone | 1414 | 7 | — | 0060-pro.js |
| decimalsOnly | 1428 | 1 | — | 0060-pro.js |
| optsFor | 1429 | 4 | — | 0060-pro.js |
| addNotes | 1436 | 4 | — | 0060-pro.js |
| exactBeside | 1443 | 4 | — | 0060-pro.js |
| plainerForms | 1447 | 17 | — | 0060-pro.js |
| engineOpts | 1464 | 7 | — | 0060-pro.js |
| timeLimit | 1494 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1512 | 14 | — | 0070-history.js |
| histLineCheck | 1552 | 16 | — | 0070-history.js |
| validAnsNo | 1568 | 1 | — | 0070-history.js |
| histNoOf | 1586 | 1 | — | 0070-history.js |
| numberLines | 1589 | 6 | histNo | 0070-history.js |
| ansSkip | 1603 | 1 | — | 0070-history.js |
| setAnsNos | 1612 | 4 | ansNos | 0070-history.js |
| ansOf | 1618 | 13 | — | 0070-history.js |
| ansFollowHistory | 1633 | 12 | — | 0070-history.js |
| ansNowIndex | 1646 | 6 | — | 0070-history.js |
| ansNowAt | 1653 | 6 | — | 0070-history.js |
| toAsk | 1674 | 1 | — | 0070-history.js |
| askUses | 1675 | 16 | — | 0070-history.js |
| saveHistoryNow | 1692 | 1 | — | 0070-history.js |
| trimHistory | 1695 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1754 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1760 | 1 | — | 0080-elements-1.js |
| histUser | 1761 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1762 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1788 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1803 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1814 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1836 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1842 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1861 | 1 | — | 0080-elements-1.js |
| pinchApply | 1864 | 9 | — | 0080-elements-1.js |
| freezeLong | 1877 | 9 | — | 0080-elements-1.js |
| thawLong | 1886 | 1 | — | 0080-elements-1.js |
| bindPinch | 1887 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1997 | 1 | — | 0080-elements-1.js |
| makeKey | 2036 | 44 | — | 0080-elements-1.js |
| bindPress | 2083 | 26 | — | 0080-elements-1.js |
| openVarPop | 2112 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2126 | 1 | — | 0080-elements-1.js |
| symPage | 2130 | 23 | — | 0080-elements-1.js |
| symFields | 2154 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2171 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2219 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2242 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2243 | 12 | — | 0080-elements-1.js |
| foldKeys | 2262 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2278 | 35 | — | 0080-elements-1.js |
| setPage | 2313 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2326 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2339 | 9 | — | 0080-elements-1.js |
| progOn | 2359 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2360 | 4 | — | 0080-elements-1.js |
| progType | 2365 | 7 | — | 0080-elements-1.js |
| progInt | 2373 | 5 | — | 0080-elements-1.js |
| progParts | 2378 | 11 | — | 0080-elements-1.js |
| progBand | 2390 | 10 | progEl | 0080-elements-1.js |
| progSave | 2400 | 1 | — | 0080-elements-1.js |
| rpnClean | 2416 | 10 | — | 0080-elements-1.js |
| rpnItem | 2427 | 8 | — | 0080-elements-1.js |
| rpnLine | 2436 | 1 | — | 0080-elements-1.js |
| rpnFill | 2438 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2445 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2452 | 1 | — | 0080-elements-1.js |
| rpnSave | 2454 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2455 | 1 | — | 0080-elements-1.js |
| rpnKey | 2459 | 7 | — | 0080-elements-1.js |
| rpnArg | 2469 | 14 | — | 0080-elements-1.js |
| rpnWork | 2486 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2496 | 1 | — | 0080-elements-1.js |
| rpnTake | 2497 | 15 | — | 0080-elements-1.js |
| rpnOp | 2512 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2537 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2548 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2559 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2565 | 7 | — | 0080-elements-1.js |
| rpnShown | 2576 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2589 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2620 | 6 | — | 0080-elements-1.js |
| progRefresh | 2627 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2632 | 37 | — | 0080-elements-1.js |
| offerUndo | 2678 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2683 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2701 | 8 | — | 0080-elements-1.js |
| tgt | 2713 | 1 | — | 0080-elements-1.js |
| targetChanged | 2714 | 1 | — | 0080-elements-1.js |
| boxSelected | 2716 | 1 | — | 0080-elements-1.js |
| insert | 2717 | 32 | — | 0080-elements-1.js |
| naturalKey | 2754 | 17 | — | 0080-elements-1.js |
| naturalMove | 2773 | 11 | — | 0080-elements-1.js |
| mlOn | 2791 | 1 | — | 0080-elements-1.js |
| mlSetup | 2802 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2831 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2833 | 1 | — | 0080-elements-1.js |
| mlFromField | 2836 | 12 | — | 0080-elements-1.js |
| mlChanged | 2849 | 12 | — | 0080-elements-1.js |
| mlWords | 2862 | 5 | — | 0080-elements-1.js |
| mlTeX | 2872 | 15 | — | 0080-elements-1.js |
| mlInsert | 2888 | 11 | — | 0080-elements-1.js |
| mlAction | 2900 | 9 | — | 0080-elements-1.js |
| action | 2909 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2999 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3117 | 14 | — | 0080-elements-1.js |
| autosize | 3131 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3153 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3160 | 15 | — | 0080-elements-1.js |
| revealX | 3175 | 15 | — | 0080-elements-1.js |
| focusExpr | 3190 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3208 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3241 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3257 | 7 | — | 0090-elements-2.js |
| normalizeField | 3264 | 7 | — | 0090-elements-2.js |
| noteField | 3281 | 9 | — | 0090-elements-2.js |
| stepField | 3290 | 13 | — | 0090-elements-2.js |
| syncTyping | 3305 | 1 | — | 0090-elements-2.js |
| exprChanged | 3306 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3327 | 1 | — | 0090-elements-2.js |
| asRead | 3328 | 1 | — | 0090-elements-2.js |
| treeProblem | 3330 | 16 | — | 0090-elements-2.js |
| isOpen | 3347 | 1 | — | 0090-elements-2.js |
| updateMathView | 3351 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3381 | 8 | — | 0090-elements-2.js |
| mathMarks | 3392 | 9 | — | 0090-elements-2.js |
| naturalSource | 3404 | 8 | — | 0090-elements-2.js |
| revealAt | 3412 | 10 | — | 0090-elements-2.js |
| revealIn | 3423 | 5 | — | 0090-elements-2.js |
| inputNotes | 3460 | 74 | — | 0090-elements-2.js |
| withNotes | 3536 | 10 | — | 0090-elements-2.js |
| previewFor | 3548 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3573 | 9 | — | 0090-elements-2.js |
| previewRefs | 3585 | 9 | — | 0090-elements-2.js |
| runPreview | 3594 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3631 | 16 | — | 0090-elements-2.js |
| shownText | 3648 | 6 | — | 0090-elements-2.js |
| displayResult | 3654 | 6 | — | 0090-elements-2.js |
| copyResultText | 3662 | 5 | — | 0090-elements-2.js |
| latexOf | 3670 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3704 | 20 | — | 0090-elements-2.js |
| ungroupText | 3726 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3732 | 4 | — | 0090-elements-2.js |
| resultText | 3736 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3747 | 40 | — | 0090-elements-2.js |
| supText | 3800 | 1 | — | 0090-elements-2.js |
| topApprox | 3802 | 13 | — | 0090-elements-2.js |
| resultLines | 3816 | 7 | — | 0090-elements-2.js |
| hasUnits | 3824 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3830 | 7 | — | 0090-elements-2.js |
| numberNodes | 3840 | 41 | — | 0090-elements-2.js |
| plainInto | 3882 | 14 | — | 0090-elements-2.js |
| groupText | 3902 | 14 | — | 0090-elements-2.js |
| mathWords | 3920 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3984 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4015 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4052 | 7 | — | 0090-elements-2.js |
| showResult | 4059 | 20 | — | 0090-elements-2.js |
| showReply | 4079 | 1 | — | 0090-elements-2.js |
| fitLines | 4082 | 33 | — | 0090-elements-2.js |
| isMathWord | 4118 | 1 | — | 0090-elements-2.js |
| mathResult | 4121 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4261 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4262 | 6 | — | 0090-elements-2.js |
| localMessage | 4268 | 13 | — | 0090-elements-2.js |
| sayable | 4289 | 1 | — | 0090-elements-2.js |
| POLE | 4290 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4291 | 1 | — | 0090-elements-2.js |
| typedCall | 4293 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4297 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4308 | 1 | — | 0100-giac-1.js |
| casKind | 4312 | 4 | — | 0100-giac-1.js |
| lateReply | 4316 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4318 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4329 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4330 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4340 | 7 | — | 0100-giac-1.js |
| casHint | 4348 | 13 | — | 0100-giac-1.js |
| casLoad | 4364 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4368 | 9 | — | 0100-giac-1.js |
| casFailText | 4379 | 1 | — | 0100-giac-1.js |
| casPlain | 4386 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4387 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4392 | 6 | — | 0100-giac-1.js |
| casChecks | 4401 | 1 | — | 0100-giac-1.js |
| casSame | 4402 | 1 | — | 0100-giac-1.js |
| casClose | 4402 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4403 | 1 | — | 0100-giac-1.js |
| casCheck | 4403 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4410 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4440 | 21 | — | 0100-giac-1.js |
| casAngled | 4466 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4472 | 12 | — | 0100-giac-1.js |
| casSigned | 4487 | 9 | — | 0100-giac-1.js |
| casTry | 4497 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4643 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4666 | 64 | — | 0100-giac-1.js |
| whyNone | 4731 | 6 | — | 0100-giac-1.js |
| topArgs | 4738 | 10 | — | 0100-giac-1.js |
| orderNote | 4750 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4753 | 1 | — | 0100-giac-1.js |
| engineForm | 4754 | 1 | — | 0100-giac-1.js |
| exactAgain | 4765 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4776 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4814 | 15 | — | 0100-giac-1.js |
| quantityName | 4829 | 1 | — | 0100-giac-1.js |
| dimText | 4831 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4843 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4848 | 25 | — | 0100-giac-1.js |
| showPreview | 4881 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4893 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4894 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4895 | 36 | — | 0100-giac-1.js |
| inchHint | 4934 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4945 | 1 | — | 0100-giac-1.js |
| symbolNote | 4948 | 20 | — | 0100-giac-1.js |
| inchNote | 4968 | 11 | — | 0100-giac-1.js |
| cutMessage | 4980 | 6 | — | 0100-giac-1.js |
| commit | 4999 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5015 | 3 | — | 0100-giac-1.js |
| commitWork | 5018 | 261 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5294 | 1 | — | 0100-giac-1.js |
| keptStale | 5295 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5297 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5301 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5308 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5354 | 19 | — | 0100-giac-1.js |
| releaseKept | 5375 | 31 | kept | 0100-giac-1.js |
| keptCut | 5412 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5463 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5487 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5497 | 16 | — | 0100-giac-1.js |
| definitionMade | 5513 | 24 | — | 0100-giac-1.js |
| setInput | 5537 | 11 | — | 0100-giac-1.js |
| hasAns | 5554 | 1 | — | 0110-giac-2.js |
| ansResolved | 5555 | 14 | — | 0110-giac-2.js |
| ansAgain | 5574 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5598 | 7 | — | 0110-giac-2.js |
| announce | 5630 | 7 | — | 0110-giac-2.js |
| formBoxes | 5663 | 1 | — | 0110-giac-2.js |
| cfRow | 5665 | 1 | — | 0110-giac-2.js |
| cfCol | 5666 | 1 | — | 0110-giac-2.js |
| cfOp | 5667 | 1 | — | 0110-giac-2.js |
| cfBig | 5668 | 1 | — | 0110-giac-2.js |
| cfT | 5669 | 1 | — | 0110-giac-2.js |
| cfLbl | 5670 | 1 | — | 0110-giac-2.js |
| textWidth | 5770 | 1 | — | 0110-giac-2.js |
| cfTeX | 5772 | 1 | — | 0110-giac-2.js |
| renderTeX | 5773 | 4 | — | 0110-giac-2.js |
| scanBox | 5781 | 11 | — | 0110-giac-2.js |
| boxText | 5793 | 5 | — | 0110-giac-2.js |
| isName | 5798 | 1 | — | 0110-giac-2.js |
| asUnknown | 5801 | 5 | — | 0110-giac-2.js |
| formUnknown | 5809 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5811 | 9 | — | 0110-giac-2.js |
| formVar | 5821 | 5 | — | 0110-giac-2.js |
| formValue | 5826 | 10 | — | 0110-giac-2.js |
| eqNames | 5837 | 4 | — | 0110-giac-2.js |
| countEq | 5841 | 1 | — | 0110-giac-2.js |
| formProblems | 5843 | 36 | — | 0110-giac-2.js |
| formMissing | 5880 | 9 | — | 0110-giac-2.js |
| openForm | 5890 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6013 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6075 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6099 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6149 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6153 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6188 | 7 | — | 0110-giac-2.js |
| showCellPos | 6195 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6200 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6228 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6238 | 1 | — | 0110-giac-2.js |
| buildEquations | 6239 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6273 | 2 | — | 0110-giac-2.js |
| removeEquation | 6275 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6286 | 6 | — | 0110-giac-2.js |
| eqSide | 6293 | 5 | — | 0110-giac-2.js |
| solveExpr | 6298 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6312 | 4 | — | 0110-giac-2.js |
| closeForm | 6316 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6328 | 4 | — | 0110-giac-2.js |
| focusBox | 6335 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6344 | 11 | — | 0110-giac-2.js |
| formEnter | 6358 | 17 | — | 0110-giac-2.js |
| formChanged | 6375 | 68 | — | 0110-giac-2.js |
| revealResult | 6447 | 14 | — | 0110-giac-2.js |
| formInsert | 6462 | 17 | — | 0110-giac-2.js |
| formCalculate | 6479 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6512 | 8 | — | 0110-giac-2.js |
| formRestore | 6520 | 8 | — | 0110-giac-2.js |
| formRemember | 6529 | 19 | — | 0110-giac-2.js |
| keepDraft | 6551 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6556 | 5 | — | 0110-giac-2.js |
| formStep | 6562 | 14 | — | 0110-giac-2.js |
| formClear | 6576 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6587 | 23 | — | 0110-giac-2.js |
| matrixCells | 6611 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6621 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6634 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6651 | 11 | — | 0110-giac-2.js |
| pasteValue | 6664 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6672 | 10 | — | 0110-giac-2.js |
| pastedValues | 6683 | 12 | — | 0110-giac-2.js |
| pasteText | 6697 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6703 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6770 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6779 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6808 | 27 | — | 0110-giac-2.js |
| parseBlock | 6835 | 17 | — | 0110-giac-2.js |
| formPaste | 6852 | 42 | — | 0110-giac-2.js |
| splitTop | 6896 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6907 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6950 | 9 | — | 0110-giac-2.js |
| hasX | 6965 | 1 | — | 0110-giac-2.js |
| r6 | 6966 | 1 | — | 0110-giac-2.js |
| eqVars | 6967 | 4 | — | 0110-giac-2.js |
| formGraphable | 6971 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6991 | 12 | — | 0110-giac-2.js |
| around | 7003 | 1 | — | 0110-giac-2.js |
| pairText | 7004 | 1 | — | 0110-giac-2.js |
| formGraph | 7005 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7089 | 11 | — | 0120-giac-3.js |
| plotSystem | 7101 | 15 | — | 0120-giac-3.js |
| matrixRows | 7127 | 15 | — | 0120-giac-3.js |
| graphRoute | 7142 | 39 | — | 0120-giac-3.js |
| graphOf | 7181 | 23 | — | 0120-giac-3.js |
| graphLabel | 7205 | 2 | — | 0120-giac-3.js |
| plottable | 7212 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7221 | 1 | — | 0120-giac-3.js |
| beforeClose | 7223 | 4 | — | 0120-giac-3.js |
| selectBox | 7229 | 17 | — | 0120-giac-3.js |
| firstPart | 7248 | 1 | — | 0120-giac-3.js |
| referenceParts | 7262 | 1 | — | 0120-giac-3.js |
| referenceText | 7263 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7264 | 1 | — | 0120-giac-3.js |
| lineRefs | 7266 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7267 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7294 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7296 | 20 | — | 0120-giac-3.js |
| putAns | 7319 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7330 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7332 | 1 | — | 0120-giac-3.js |
| rowValue | 7363 | 8 | — | 0120-giac-3.js |
| insertText | 7374 | 1 | — | 0120-giac-3.js |
| wrapValue | 7375 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7378 | 7 | — | 0120-giac-3.js |
| roundHowText | 7386 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7392 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7398 | 1 | — | 0120-giac-3.js |
| sureZeros | 7403 | 5 | — | 0120-giac-3.js |
| farFrom | 7409 | 8 | — | 0120-giac-3.js |
| halfUlp | 7418 | 1 | — | 0120-giac-3.js |
| keptValue | 7426 | 7 | — | 0120-giac-3.js |
| applyUnc | 7435 | 1 | — | 0120-giac-3.js |
| settlePM | 7440 | 1 | — | 0120-giac-3.js |
| settleUnc | 7445 | 22 | — | 0120-giac-3.js |
| pmRight | 7484 | 1 | — | 0120-giac-3.js |
| lossKind | 7485 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7500 | 1 | — | 0120-giac-3.js |
| lossFound | 7503 | 18 | — | 0120-giac-3.js |
| settleLoss | 7523 | 34 | — | 0120-giac-3.js |
| lossPreview | 7559 | 6 | — | 0120-giac-3.js |
| decParts | 7567 | 1 | — | 0120-giac-3.js |
| sigDigits | 7569 | 1 | — | 0120-giac-3.js |
| roundSig | 7571 | 1 | — | 0120-giac-3.js |
| decAgree | 7573 | 1 | — | 0120-giac-3.js |
| curPrecision | 7575 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7579 | 1 | — | 0120-giac-3.js |
| ansBack | 7595 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7613 | 1 | — | 0120-giac-3.js |
| bigGet | 7619 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7622 | 1 | — | 0120-giac-3.js |
| bigTried | 7623 | 1 | — | 0120-giac-3.js |
| hpGet | 7624 | 1 | — | 0120-giac-3.js |
| selUnc | 7628 | 5 | — | 0120-giac-3.js |
| lineUsable | 7634 | 1 | — | 0120-giac-3.js |
| refApprox | 7636 | 6 | — | 0120-giac-3.js |
| refineRefs | 7646 | 36 | — | 0120-giac-3.js |
| askExact | 7688 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7696 | 10 | — | 0120-giac-3.js |
| knowSure | 7708 | 26 | — | 0120-giac-3.js |
| sureRefs | 7735 | 1 | — | 0120-giac-3.js |
| lineAgain | 7741 | 1 | — | 0120-giac-3.js |
| ungrouped | 7742 | 1 | — | 0120-giac-3.js |
| bigExact | 7743 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7784 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7796 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7802 | 4 | — | 0120-giac-3.js |
| insertResult | 7807 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7845 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7854 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7856 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7862 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7863 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7871 | 1 | — | 0120-giac-3.js |
| renderHistory | 7879 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7918 | 4 | — | 0120-giac-3.js |
| drawOlder | 7922 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7937 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7941 | 12 | — | 0120-giac-3.js |
| historyItem | 7954 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8017 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8043 | 16 | — | 0120-giac-3.js |
| oneItems | 8065 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8066 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8067 | 11 | — | 0120-giac-3.js |
| oneLines | 8078 | 14 | — | 0120-giac-3.js |
| edgeFade | 8094 | 6 | — | 0120-giac-3.js |
| fadeSel | 8104 | 1 | — | 0120-giac-3.js |
| fadesIn | 8105 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8118 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8127 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8153 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8204 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8205 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8213 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8247 | 93 | — | 0120-giac-3.js |
| functionOfX | 8343 | 8 | — | 0120-giac-3.js |
| outerParens | 8352 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8371 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8430 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8440 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8450 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8463 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8467 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8479 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8481 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8494 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8497 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8517 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8523 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8524 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8531 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8561 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8562 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8566 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8584 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8702 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8749 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8935 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8997 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9029 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9050 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10164 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10178 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10181 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10187 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10188 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10205 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10209 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10210 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10222 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10232 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10294 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10334 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10463 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10505 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10512 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10513 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10525 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10526 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10527 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10528 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10534 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10560 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10568 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10634 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10676 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10685 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10694 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10703 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10713 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10727 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10743 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10748 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10760 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10761 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10763 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10766 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10772 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10785 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10786 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10788 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10795 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10813 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10824 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10829 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10843 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10858 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10872 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10873 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 10922 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10924 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10967 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10985 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10993 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11014 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11015 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 11027 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11043 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11077 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11091 | 152 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11244 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11253 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11271 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11280 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11301 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11307 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11328 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11334 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11344 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11359 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11391 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11396 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11435 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11464 | 17 | — | 0150-a-line-of-the.js |
| panel | 11483 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11528 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11601 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11609 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11630 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11635 | 14 | — | 0160-examples.js |
| runStarter | 11649 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11659 | 1 | — | 0160-examples.js |
| useExample | 11801 | 5 | — | 0160-examples.js |
| openExamples | 11806 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11840 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11875 | 7 | — | 0170-catalogs.js |
| catName | 11919 | 1 | — | 0170-catalogs.js |
| openCatalog | 12038 | 73 | — | 0170-catalogs.js |
| catalogRow | 12111 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12145 | 11 | — | 0170-catalogs.js |
| useItem | 12156 | 5 | — | 0170-catalogs.js |
| unitText | 12198 | 5 | — | 0170-catalogs.js |
| loadSugData | 12203 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12210 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12238 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12254 | 15 | — | 0170-catalogs.js |
| unitsIn | 12271 | 14 | — | 0170-catalogs.js |
| unitNote | 12285 | 1 | — | 0170-catalogs.js |
| conversionChips | 12320 | 13 | — | 0170-catalogs.js |
| nameChips | 12335 | 40 | — | 0170-catalogs.js |
| unitCategory | 12376 | 4 | — | 0170-catalogs.js |
| showSuggest | 12380 | 11 | — | 0170-catalogs.js |
| applySuggest | 12392 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12413 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12455 | 62 | — | 0170-catalogs.js |
| argContext | 12522 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12540 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12576 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12604 | 1 | — | 0180-plot.js |
| topParts | 12606 | 12 | — | 0180-plot.js |
| topEquals | 12619 | 9 | — | 0180-plot.js |
| polarText | 12629 | 1 | — | 0180-plot.js |
| lineItems | 12631 | 28 | — | 0180-plot.js |
| equal2dKey | 12663 | 1 | — | 0180-plot.js |
| equal2dFor | 12664 | 9 | — | 0180-plot.js |
| plotItems | 12673 | 7 | — | 0180-plot.js |
| itemDefines | 12683 | 1 | — | 0180-plot.js |
| boxKind | 12698 | 1 | — | 0180-plot.js |
| tRange | 12700 | 1 | — | 0180-plot.js |
| sampleCurve | 12702 | 27 | — | 0180-plot.js |
| marchCells | 12731 | 48 | — | 0180-plot.js |
| gridAxis | 12779 | 1 | — | 0180-plot.js |
| computeImplicit | 12781 | 50 | — | 0180-plot.js |
| implicitWindow | 12832 | 8 | — | 0180-plot.js |
| shownExpr | 12843 | 1 | — | 0180-plot.js |
| setItems | 12844 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12884 | 1 | — | 0190-sliders.js |
| sliderLetters | 12886 | 10 | — | 0190-sliders.js |
| withSliders | 12897 | 7 | — | 0190-sliders.js |
| sliderOf | 12907 | 9 | — | 0190-sliders.js |
| sliderSet | 12916 | 5 | — | 0190-sliders.js |
| sliderValues | 12921 | 5 | — | 0190-sliders.js |
| sliderShown | 12926 | 1 | — | 0190-sliders.js |
| sliderBox | 12929 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13057 | 22 | — | 0190-sliders.js |
| sliderGif | 13081 | 39 | — | 0190-sliders.js |
| frameWithBand | 13121 | 12 | — | 0190-sliders.js |
| closedCurve | 13135 | 6 | — | 0190-sliders.js |
| selfCrossings | 13147 | 35 | — | 0190-sliders.js |
| crossesItself | 13182 | 38 | — | 0190-sliders.js |
| overlapShare | 13223 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13259 | 1 | — | 0190-sliders.js |
| curveValue | 13260 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13276 | 23 | — | 0190-sliders.js |
| computeCurves | 13299 | 12 | — | 0190-sliders.js |
| curvesBox | 13312 | 8 | — | 0190-sliders.js |
| drawCurves | 13320 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13340 | 10 | — | 0190-sliders.js |
| openPlot | 13350 | 207 | — | 0190-sliders.js |
| openPlotWith | 13565 | 30 | — | 0190-sliders.js |
| askEngine | 13600 | 4 | — | 0190-sliders.js |
| askNumber | 13609 | 4 | — | 0190-sliders.js |
| askText | 13615 | 1 | — | 0190-sliders.js |
| withoutC | 13619 | 8 | — | 0190-sliders.js |
| applyPending | 13628 | 45 | — | 0190-sliders.js |
| compute | 13673 | 98 | — | 0190-sliders.js |
| autoView | 13771 | 50 | — | 0190-sliders.js |
| ctlRoom | 13822 | 4 | — | 0190-sliders.js |
| withoutRoom | 13827 | 5 | — | 0190-sliders.js |
| gifRoom | 13833 | 5 | — | 0190-sliders.js |
| niceStep | 13838 | 6 | — | 0190-sliders.js |
| engineNum | 13846 | 3 | — | 0190-sliders.js |
| fmt | 13850 | 7 | — | 0190-sliders.js |
| gridValues | 13859 | 8 | — | 0190-sliders.js |
| viewOk | 13868 | 4 | — | 0190-sliders.js |
| draw | 13872 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13983 | 27 | — | 0190-sliders.js |
| shortValue | 14012 | 10 | — | 0190-sliders.js |
| zoom | 14022 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14053 | 134 | — | 0190-sliders.js |
| showPoint | 14187 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14213 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14261 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14262 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14267 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14283 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14287 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14288 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14303 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14332 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14342 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14363 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14415 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14419 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14420 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14422 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14426 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14437 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14448 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14458 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14484 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14500 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14521 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14528 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14535 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14554 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14572 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14574 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14587 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14614 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14616 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14621 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14634 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14642 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14644 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14664 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14687 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14693 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14700 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14719 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14750 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14762 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14775 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14777 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14782 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14788 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14789 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14791 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14792 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14799 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14810 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14838 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14906 | 62 | — | 0230-area.js |
| syncAreaBox | 14969 | 8 | — | 0230-area.js |
| setAreaOpen | 14979 | 11 | — | 0230-area.js |
| revToggled | 14992 | 11 | — | 0230-area.js |
| revFailed | 15011 | 6 | — | 0230-area.js |
| revLit | 15017 | 1 | — | 0230-area.js |
| revTo3d | 15018 | 25 | — | 0230-area.js |
| revHint | 15045 | 13 | — | 0230-area.js |
| revReady | 15060 | 7 | — | 0230-area.js |
| buildShapes | 15071 | 27 | — | 0230-area.js |
| buildShapes2d | 15098 | 1 | — | 0230-area.js |
| drawShape2d | 15101 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15113 | 23 | — | 0230-area.js |
| areaG | 15136 | 1 | — | 0230-area.js |
| areaTyped | 15140 | 1 | — | 0230-area.js |
| areaPairChanged | 15141 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15213 | 16 | — | 0230-area.js |
| findCrossings | 15233 | 35 | — | 0230-area.js |
| crossingsOver | 15271 | 12 | — | 0230-area.js |
| niceNumber | 15285 | 14 | — | 0230-area.js |
| short | 15299 | 1 | — | 0230-area.js |
| numberPart | 15301 | 4 | — | 0230-area.js |
| splitRoots | 15306 | 8 | — | 0230-area.js |
| computeArea | 15317 | 11 | — | 0230-area.js |
| areaNotDrawn | 15329 | 10 | — | 0230-area.js |
| areaKey | 15340 | 4 | — | 0230-area.js |
| showAreaMode | 15344 | 7 | — | 0230-area.js |
| setAreaMode | 15351 | 11 | — | 0230-area.js |
| revealArea | 15363 | 9 | — | 0230-area.js |
| computeAreaOnly | 15373 | 75 | — | 0230-area.js |
| seriesY | 15450 | 11 | — | 0230-area.js |
| drawArea | 15461 | 88 | — | 0230-area.js |
| fmtK | 15550 | 5 | — | 0230-area.js |
| revState | 15556 | 4 | — | 0230-area.js |
| revUndoable | 15560 | 12 | — | 0230-area.js |
| revRestore | 15572 | 7 | — | 0230-area.js |
| revOpen | 15580 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15599 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15600 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15602 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15607 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15619 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15622 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15637 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15671 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15678 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15686 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15707 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15717 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15721 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15776 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15778 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15916 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15943 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16025 | 141 | — | 0240-solids-of-revolution.js |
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
| memAdd | 26610 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26665 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26670 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26687 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26697 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26703 | 5 | — | 0420-what-is-new.js |
| closeNews | 26710 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26711 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26762 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26785 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26786 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26789 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26800 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26802 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26831 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26841 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26846 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26855 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26905 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26907 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26923 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26932 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26941 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26959 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26981 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26999 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27008 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27025 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27028 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27034 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27043 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27053 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27064 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27088 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27109 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27110 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27124 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27130 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27136 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27151 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27255 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27262 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27290 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27296 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27305 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27312 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27319 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27321 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27327 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27332 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27337 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27338 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27339 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27348 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27353 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27364 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27371 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27395 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27398 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27415 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27446 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27453 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27456 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27459 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27463 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27474 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27493 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27712 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27730 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27732 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27740 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27743 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27752 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27759 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27766 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27794 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27795 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27799 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27811 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27825 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27887 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27920 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28008 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28021 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28054 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28118 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28120 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28158 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28165 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28167 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28168 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28170 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28170 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28172 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28174 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28177 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28181 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28181 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28183 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28184 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28185 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28187 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28189 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28202 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28206 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28207 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28211 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28270 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28280 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28290 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28388 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28462 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28511 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28585 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28625 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28631 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28689 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28696 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28698 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28718 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28719 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28720 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28722 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28725 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28726 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28772 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28787 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28791 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28797 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28803 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28849 | 1 | — | 0450-conversion.js |
| fuelFrom | 28850 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28853 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28872 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28874 | 5 | — | 0460-statistics-1.js |
| statNum | 28880 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28895 | 5 | — | 0460-statistics-1.js |
| statVal | 28904 | 4 | — | 0460-statistics-1.js |
| statPlain | 28916 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28927 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28939 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28951 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28964 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28971 | 4 | — | 0460-statistics-1.js |
| statMedian | 28981 | 1 | — | 0460-statistics-1.js |
| statSum | 28985 | 5 | — | 0460-statistics-1.js |
| statOne | 28991 | 17 | — | 0460-statistics-1.js |
| allSame | 29011 | 1 | — | 0460-statistics-1.js |
| statLine | 29014 | 17 | — | 0460-statistics-1.js |
| statR2 | 29033 | 10 | — | 0460-statistics-1.js |
| statModels | 29044 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29163 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29173 | 19 | — | 0460-statistics-1.js |
| slipKey | 29220 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29222 | 155 | — | 0460-statistics-1.js |
| importDecode | 29392 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29409 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29430 | 7 | — | 0460-statistics-1.js |
| importParse | 29438 | 33 | — | 0460-statistics-1.js |
| importFailText | 29471 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29482 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29497 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29572 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29596 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29602 | 2 | — | 0460-statistics-1.js |
| noteWord | 29606 | 1 | — | 0460-statistics-1.js |
| noteUses | 29608 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29622 | 666 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30293 | 9 | — | 0460-statistics-1.js |
| DISTS | 30303 | 7 | — | 0460-statistics-1.js |
| distCheck | 30312 | 7 | — | 0460-statistics-1.js |
| distPdf | 30320 | 14 | — | 0460-statistics-1.js |
| distMoments | 30355 | 7 | — | 0470-statistics-2.js |
| distRange | 30362 | 8 | — | 0470-statistics-2.js |
| distExpr | 30376 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30393 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30436 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30464 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30480 | 8 | — | 0470-statistics-2.js |
| tickNum | 30488 | 1 | — | 0470-statistics-2.js |
| binStep | 30492 | 10 | — | 0470-statistics-2.js |
| statPoly | 30503 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30524 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30526 | 1 | — | 0470-statistics-2.js |
| statsNow | 30532 | 1 | — | 0470-statistics-2.js |
| statsWith | 30539 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30551 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30574 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30588 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31326 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31713 | 1 | — | 0480-tools-1.js |
| toolMatches | 31714 | 6 | — | 0480-tools-1.js |
| toolTexts | 31725 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31738 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31747 | 4 | — | 0480-tools-1.js |
| toolMoment | 31756 | 1 | — | 0480-tools-1.js |
| toolCopy | 31757 | 1 | — | 0480-tools-1.js |
| toolKeep | 31758 | 1 | — | 0480-tools-1.js |
| toolMemo | 31760 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31761 | 1 | — | 0480-tools-1.js |
| itApi | 31762 | 8 | — | 0480-tools-1.js |
| loadCAD | 31771 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31777 | 4 | — | 0480-tools-1.js |
| cadApi | 31781 | 12 | — | 0480-tools-1.js |
| openCAD | 31793 | 4 | — | 0480-tools-1.js |
| pickCad | 31799 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31824 | 8 | — | 0480-tools-1.js |
| cadArrived | 31832 | 26 | — | 0480-tools-1.js |
| loadAR | 31859 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31862 | 4 | — | 0480-tools-1.js |
| arApi | 31868 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31875 | 3 | — | 0480-tools-1.js |
| loadTech | 31881 | 4 | — | 0480-tools-1.js |
| jsonOf | 31885 | 1 | — | 0480-tools-1.js |
| techApi | 31886 | 23 | — | 0480-tools-1.js |
| openTech | 31909 | 3 | — | 0480-tools-1.js |
| addToolLine | 31914 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31928 | 1 | — | 0480-tools-1.js |
| itKindOf | 31933 | 15 | — | 0480-tools-1.js |
| itWork | 31948 | 4 | — | 0480-tools-1.js |
| itPreview | 31953 | 8 | — | 0480-tools-1.js |
| itCommit | 31962 | 8 | — | 0480-tools-1.js |
| updateItBand | 31973 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31989 | 3 | — | 0480-tools-1.js |
| useTool | 31992 | 11 | — | 0480-tools-1.js |
| toolRow | 32003 | 5 | — | 0480-tools-1.js |
| openTools | 32008 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32074 | 2 | — | 0480-tools-1.js |
| PV | 32077 | 23 | — | 0480-tools-1.js |
| PHYS | 32102 | 144 | — | 0480-tools-1.js |
| sigDigits | 32247 | 8 | — | 0480-tools-1.js |
| sigRound | 32257 | 13 | — | 0480-tools-1.js |
| unitShow | 32271 | 1 | — | 0480-tools-1.js |
| supNum | 32272 | 1 | — | 0480-tools-1.js |
| unitDim | 32275 | 8 | — | 0480-tools-1.js |
| physValue | 32285 | 15 | — | 0480-tools-1.js |
| physParse | 32301 | 6 | — | 0480-tools-1.js |
| physSolve | 32308 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32349 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32550 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32551 | 1 | — | 0480-tools-1.js |
| prRng | 32554 | 5 | — | 0480-tools-1.js |
| prGcd | 32559 | 1 | — | 0480-tools-1.js |
| prQ | 32560 | 1 | — | 0480-tools-1.js |
| prQtext | 32561 | 1 | — | 0480-tools-1.js |
| prPoly | 32564 | 9 | — | 0480-tools-1.js |
| prMake | 32574 | 75 | — | 0480-tools-1.js |
| prSteps | 32650 | 1 | — | 0480-tools-1.js |
| prAsk | 32651 | 6 | — | 0480-tools-1.js |
| prAnswer | 32658 | 8 | — | 0480-tools-1.js |
| prParts | 32667 | 7 | — | 0480-tools-1.js |
| prJudge | 32675 | 23 | — | 0480-tools-1.js |
| prHint | 32699 | 11 | — | 0480-tools-1.js |
| prRedo | 32710 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32711 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32712 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32716 | 2 | — | 0480-tools-1.js |
| prIsIT | 32718 | 1 | — | 0480-tools-1.js |
| prSub | 32719 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32720 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32721 | 76 | — | 0480-tools-1.js |
| prAskIT | 32797 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32823 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32835 | 18 | — | 0480-tools-1.js |
| prHintIT | 32854 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32882 | 32 | — | 0480-tools-1.js |
| itGoName | 33030 | 6 | — | 0490-tools-2.js |
| itGo | 33036 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33041 | 23 | — | 0490-tools-2.js |
| openITIndex | 33064 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33078 | 13 | — | 0490-tools-2.js |
| prPrint | 33091 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33101 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33211 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33295 | 1 | — | 0490-tools-2.js |
| cardOf | 33304 | 1 | — | 0490-tools-2.js |
| levelName | 33305 | 1 | — | 0490-tools-2.js |
| openLearn | 33306 | 30 | — | 0490-tools-2.js |
| cardGraph | 33337 | 34 | — | 0490-tools-2.js |
| cardExample | 33375 | 18 | — | 0490-tools-2.js |
| cardSection | 33393 | 1 | — | 0490-tools-2.js |
| symLearned | 33410 | 1 | — | 0490-tools-2.js |
| symDictInto | 33411 | 26 | — | 0490-tools-2.js |
| symExample | 33441 | 7 | — | 0490-tools-2.js |
| symSlider | 33449 | 25 | — | 0490-tools-2.js |
| openSymCard | 33475 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33502 | 33 | — | 0490-tools-2.js |
| openCard | 33536 | 34 | — | 0490-tools-2.js |
| autoArgs | 33571 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33581 | 27 | — | 0490-tools-2.js |
| keyWhere | 33612 | 8 | — | 0490-tools-2.js |
| howShown | 33620 | 1 | — | 0490-tools-2.js |
| howGo | 33621 | 1 | — | 0490-tools-2.js |
| howRow | 33622 | 9 | — | 0490-tools-2.js |
| cardForLine | 33632 | 24 | — | 0490-tools-2.js |
| cardKeys | 33657 | 1 | — | 0490-tools-2.js |
| cardHow | 33662 | 7 | — | 0490-tools-2.js |
| lsE | 33670 | 1 | — | 0490-tools-2.js |
| lsS | 33671 | 1 | — | 0490-tools-2.js |
| ownText | 33673 | 1 | — | 0490-tools-2.js |
| lessonFill | 33684 | 10 | — | 0490-tools-2.js |
| prHow | 33696 | 1 | — | 0490-tools-2.js |
| unitSheet | 33699 | 10 | — | 0490-tools-2.js |
| newestLine | 33712 | 1 | — | 0490-tools-2.js |
| openToolId | 33713 | 1 | — | 0490-tools-2.js |
| open3dTry | 33714 | 7 | — | 0490-tools-2.js |
| needLine | 33721 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33722 | 36 | — | 0490-tools-2.js |
| openAppCard | 33758 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33777 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33782 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33790 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33802 | 8 | — | 0500-lists.js |
| openLists | 33810 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33820 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33887 | 2 | — | 0510-result-actions.js |
| copyActs | 33889 | 1 | — | 0510-result-actions.js |
| valueSheet | 33890 | 6 | — | 0510-result-actions.js |
| resultSheet | 33904 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33917 | 7 | — | 0510-result-actions.js |
| keepResult | 33931 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34104 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34309 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34346 | 11 | — | 0520-settings.js |
| fitBar | 34363 | 8 | — | 0520-settings.js |
| fitEntry | 34381 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34397 | 10 | — | 0520-settings.js |
| precisionSheet | 34408 | 14 | — | 0520-settings.js |
| cycle | 34422 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34448 | 5 | — | 0530-about.js |
| shareApp | 34454 | 6 | — | 0530-about.js |
| sendFeedback | 34462 | 9 | — | 0530-about.js |
| openAbout | 34471 | 51 | — | 0530-about.js |
| loadLicenses | 34523 | 10 | — | 0530-about.js |
| openLicenses | 34533 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34563 | 1 | — | 0540-pro.js |
| proPrompt | 34569 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34606 | 5 | — | 0540-pro.js |
| openTerms | 34614 | 1 | — | 0540-pro.js |
| cautionLine | 34620 | 4 | — | 0540-pro.js |
| joinSentences | 34625 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34630 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34642 | 1 | — | 0540-pro.js |
| PRO_LINE | 34644 | 24 | — | 0540-pro.js |
| PRO_INFO | 34669 | 32 | — | 0540-pro.js |
| proFeatures | 34705 | 7 | — | 0540-pro.js |
| proIco | 34735 | 6 | — | 0540-pro.js |
| freeFeatures | 34742 | 6 | — | 0540-pro.js |
| openPro | 34748 | 7 | — | 0540-pro.js |
| proStrip | 34759 | 18 | — | 0540-pro.js |
| fillPro | 34777 | 78 | — | 0540-pro.js |
| buyPro | 34855 | 4 | — | 0540-pro.js |
| restorePro | 34859 | 5 | — | 0540-pro.js |
| proChanged | 34865 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34881 | 30 | — | 0550-export.js |
| plainNumber | 34916 | 4 | — | 0550-export.js |
| clearHistImport | 34928 | 4 | histImport | 0550-export.js |
| importHistory | 34932 | 6 | histImport | 0550-export.js |
| csvContext | 34953 | 6 | — | 0550-export.js |
| readContext | 34959 | 13 | — | 0550-export.js |
| mapSnapshot | 34972 | 1 | — | 0550-export.js |
| fitFormOk | 34977 | 1 | — | 0550-export.js |
| histArith | 34978 | 1 | — | 0550-export.js |
| histValueOk | 34979 | 1 | — | 0550-export.js |
| saysExact | 34982 | 1 | — | 0550-export.js |
| keptValueOk | 34983 | 1 | — | 0550-export.js |
| histDec | 34991 | 1 | — | 0550-export.js |
| histKindCell | 34999 | 1 | — | 0550-export.js |
| histValueCell | 35006 | 1 | — | 0550-export.js |
| histSolFits | 35009 | 9 | — | 0550-export.js |
| histValueFits | 35021 | 21 | — | 0550-export.js |
| histToolFromFile | 35046 | 15 | — | 0550-export.js |
| withZeros | 35063 | 1 | — | 0550-export.js |
| histKeyExpr | 35064 | 1 | — | 0550-export.js |
| histFromComma | 35066 | 7 | — | 0550-export.js |
| histFromFile | 35077 | 6 | — | 0550-export.js |
| histExprFromFile | 35086 | 4 | — | 0550-export.js |
| histMinute | 35092 | 1 | — | 0550-export.js |
| histFileSame | 35105 | 23 | — | 0550-export.js |
| histAnswerKey | 35131 | 6 | — | 0550-export.js |
| histSameLine | 35140 | 2 | — | 0550-export.js |
| renumberRead | 35146 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35161 | 6 | — | 0550-export.js |
| parseHistoryFile | 35168 | 91 | — | 0550-export.js |
| histCsvKey | 35284 | 1 | — | 0550-export.js |
| readHistoryFile | 35293 | 85 | histPinned | 0550-export.js |
| historyFileText | 35382 | 1 | — | 0550-export.js |
| exportHistory | 35385 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35416 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35421 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35429 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35439 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35445 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35454 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35472 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35502 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35525 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35532 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35567 | 7 | — | 0570-back-pause.js |
| resetKeys | 35578 | 5 | — | 0570-back-pause.js |
| resetSheet | 35583 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35608 | 12 | — | 0570-back-pause.js |
| undoReady | 35622 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35626 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35628 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35631 | 7 | — | 0570-back-pause.js |
| resetAll | 35638 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35668 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35677 | 23 | — | 0570-back-pause.js |
| defsOf | 35700 | 1 | — | 0570-back-pause.js |
| namesGone | 35702 | 10 | — | 0570-back-pause.js |
| putBackLater | 35715 | 7 | — | 0570-back-pause.js |
| lostSheet | 35724 | 10 | — | 0570-back-pause.js |
| resetUndo | 35734 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35795 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35804 | 4 | — | 0570-back-pause.js |
| plainObj | 35808 | 1 | — | 0570-back-pause.js |
| keptInner | 35810 | 1 | — | 0570-back-pause.js |
| nameOk | 35812 | 1 | — | 0570-back-pause.js |
| textOk | 35813 | 1 | — | 0570-back-pause.js |
| defVarOk | 35814 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35815 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35818 | 2 | — | 0570-back-pause.js |
| backupValue | 35821 | 57 | — | 0570-back-pause.js |
| backupCheck | 35881 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35930 | 4 | — | 0570-back-pause.js |
| utf8Size | 35955 | 10 | — | 0570-back-pause.js |
| megabytes | 35965 | 1 | — | 0570-back-pause.js |
| groupedInt | 35966 | 1 | — | 0570-back-pause.js |
| backupOver | 35968 | 35 | — | 0570-back-pause.js |
| backupData | 36004 | 24 | — | 0570-back-pause.js |
| backupExport | 36028 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36065 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36079 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36097 | 13 | — | 0570-back-pause.js |
| backupArrived | 36111 | 7 | — | 0570-back-pause.js |
| backupSheet | 36119 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36149 | 1 | — | 0570-back-pause.js |
| defineEach | 36151 | 12 | — | 0570-back-pause.js |
| backupApply | 36163 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36214 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36215 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36248 | 3 | — | 0580-boot.js |
| activeSkin | 36251 | 1 | — | 0580-boot.js |
| skinFace | 36253 | 6 | — | 0580-boot.js |
| openSettingAt | 36260 | 8 | — | 0580-boot.js |
| openThemes | 36269 | 5 | — | 0580-boot.js |
| closeSkinTip | 36279 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36280 | 21 | skinTip | 0580-boot.js |
| tellBars | 36304 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36314 | 7 | — | 0580-boot.js |
| addKeyHint | 36322 | 4 | — | 0580-boot.js |
| syncKeyHints | 36326 | 6 | — | 0580-boot.js |
| fitKeyHints | 36334 | 13 | — | 0580-boot.js |
| applyTheme | 36348 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36379 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36403 | 20 | — | 0580-boot.js |
| chooseLanguage | 36426 | 5 | — | 0580-boot.js |
| langAutoLabel | 36432 | 5 | — | 0580-boot.js |
| langAutoNote | 36437 | 1 | — | 0580-boot.js |
| setLanguage | 36438 | 25 | — | 0580-boot.js |
| boot | 36487 | 28 | — | 0580-boot.js |
| startupMark | 36520 | 8 | — | 0580-boot.js |
| startEngine | 36528 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
