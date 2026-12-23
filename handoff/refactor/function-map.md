# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,579、ページの関数の一番上の関数 1,616、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22725 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30582 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29616 | 666 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24112 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5018 | 261 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22469 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25548 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27492 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13350 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34098 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16279 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24764 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21555 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32343 | 193 | tools | 0480-tools-1.js |
| openWhole | 8749 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18873 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31320 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20548 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19639 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16502 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21347 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29216 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11091 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32096 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17065 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25888 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16024 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4497 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15777 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14052 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11252 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1720 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2712 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27726 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1587 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10479 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1727 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2217 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2453 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26058 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7878 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2677 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26186 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29489 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1724 | 47 | 2 | keepLine, releaseKept |
| histSel | 1702 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1729 | 7 | 2 | liveCell, liveCellOff |
| page | 2011 | 7 | 2 | setPage, settingsChanged |
| sugData | 12172 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1704 | 5 | 2 | memAdd, memOp |
| backupTip | 36207 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1702 | 4 | 2 | closeNews, showNews |
| fromBand | 1730 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 4987 | 4 | 2 | commit, commitWork |
| ansLater | 558 | 3 | 2 | ansAgain, ansBack |
| committing | 4987 | 3 | 2 | commit, commitWork |
| skinTip | 36272 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1702 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1729 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1800 | 2 | 2 | autoFold, foldKeys |
| refitT | 776 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 857 | 1 | 2 | openSettings, saveSettings |
| livePending | 1728 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4987 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11629 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12172 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34919 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26930 | 4 | 1 | digitsMark |
| histReveal | 1733 | 3 | 1 | revealHistLine |
| pinch | 1860 | 3 | 1 | bindPinch |
| engineName | 34432 | 3 | 1 | startEngine |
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
| engineNum | 13845 | 3 | — | 0190-sliders.js |
| fmt | 13849 | 7 | — | 0190-sliders.js |
| gridValues | 13858 | 8 | — | 0190-sliders.js |
| viewOk | 13867 | 4 | — | 0190-sliders.js |
| draw | 13871 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13982 | 27 | — | 0190-sliders.js |
| shortValue | 14011 | 10 | — | 0190-sliders.js |
| zoom | 14021 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14052 | 134 | — | 0190-sliders.js |
| showPoint | 14186 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14212 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14260 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14261 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14266 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14282 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14286 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14287 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14302 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14331 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14341 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14362 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14414 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14418 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14419 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14421 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14425 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14436 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14447 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14457 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14483 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14499 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14520 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14527 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14534 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14553 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14571 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14573 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14586 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14613 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14615 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14620 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14633 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14641 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14643 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14663 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14686 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14692 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14699 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14718 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14749 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14761 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14774 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14776 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14781 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14787 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14788 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14790 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14791 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14798 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14809 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14837 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14905 | 62 | — | 0230-area.js |
| syncAreaBox | 14968 | 8 | — | 0230-area.js |
| setAreaOpen | 14978 | 11 | — | 0230-area.js |
| revToggled | 14991 | 11 | — | 0230-area.js |
| revFailed | 15010 | 6 | — | 0230-area.js |
| revLit | 15016 | 1 | — | 0230-area.js |
| revTo3d | 15017 | 25 | — | 0230-area.js |
| revHint | 15044 | 13 | — | 0230-area.js |
| revReady | 15059 | 7 | — | 0230-area.js |
| buildShapes | 15070 | 27 | — | 0230-area.js |
| buildShapes2d | 15097 | 1 | — | 0230-area.js |
| drawShape2d | 15100 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15112 | 23 | — | 0230-area.js |
| areaG | 15135 | 1 | — | 0230-area.js |
| areaTyped | 15139 | 1 | — | 0230-area.js |
| areaPairChanged | 15140 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15212 | 16 | — | 0230-area.js |
| findCrossings | 15232 | 35 | — | 0230-area.js |
| crossingsOver | 15270 | 12 | — | 0230-area.js |
| niceNumber | 15284 | 14 | — | 0230-area.js |
| short | 15298 | 1 | — | 0230-area.js |
| numberPart | 15300 | 4 | — | 0230-area.js |
| splitRoots | 15305 | 8 | — | 0230-area.js |
| computeArea | 15316 | 11 | — | 0230-area.js |
| areaNotDrawn | 15328 | 10 | — | 0230-area.js |
| areaKey | 15339 | 4 | — | 0230-area.js |
| showAreaMode | 15343 | 7 | — | 0230-area.js |
| setAreaMode | 15350 | 11 | — | 0230-area.js |
| revealArea | 15362 | 9 | — | 0230-area.js |
| computeAreaOnly | 15372 | 75 | — | 0230-area.js |
| seriesY | 15449 | 11 | — | 0230-area.js |
| drawArea | 15460 | 88 | — | 0230-area.js |
| fmtK | 15549 | 5 | — | 0230-area.js |
| revState | 15555 | 4 | — | 0230-area.js |
| revUndoable | 15559 | 12 | — | 0230-area.js |
| revRestore | 15571 | 7 | — | 0230-area.js |
| revOpen | 15579 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15598 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15599 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15601 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15606 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15618 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15621 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15636 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15670 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15677 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15685 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15706 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15716 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15720 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15775 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15777 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15915 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15942 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16024 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16168 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16200 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16213 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16229 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16230 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16232 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16244 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16257 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16264 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16268 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16279 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16485 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16502 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16667 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16685 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16688 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16712 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16732 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16739 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16764 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16777 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16843 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16956 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16991 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17004 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17034 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17056 | 1 | — | 0260-volume.js |
| shapeTo3d | 17058 | 7 | — | 0260-volume.js |
| buildVolume3d | 17065 | 143 | — | 0260-volume.js |
| volumeAuto | 17210 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17222 | 6 | — | 0260-volume.js |
| drawSphere | 17230 | 26 | — | 0260-volume.js |
| clearVolume | 17257 | 8 | — | 0260-volume.js |
| setVolumeShade | 17267 | 15 | — | 0260-volume.js |
| solidNow | 17290 | 7 | — | 0260-volume.js |
| showSolidValues | 17297 | 17 | — | 0260-volume.js |
| solidRefresh | 17315 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17320 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17327 | 30 | — | 0260-volume.js |
| volumeSetup | 17358 | 10 | — | 0260-volume.js |
| realRegion | 17378 | 10 | — | 0260-volume.js |
| findRealRegion | 17388 | 58 | — | 0260-volume.js |
| signChanges | 17447 | 9 | — | 0260-volume.js |
| polar | 17456 | 1 | — | 0260-volume.js |
| regionExpr | 17459 | 6 | — | 0260-volume.js |
| regionNumeric | 17467 | 10 | — | 0260-volume.js |
| regionDigits | 17478 | 1 | — | 0260-volume.js |
| regionExact | 17484 | 1 | — | 0260-volume.js |
| regionIntegral | 17487 | 9 | — | 0260-volume.js |
| aboutValue | 17497 | 1 | — | 0260-volume.js |
| computeVolume | 17500 | 32 | — | 0260-volume.js |
| encOffer | 17535 | 9 | — | 0260-volume.js |
| computeSurface | 17546 | 64 | — | 0260-volume.js |
| encD | 17633 | 1 | — | 0260-volume.js |
| encGrid | 17635 | 5 | — | 0260-volume.js |
| encParts | 17641 | 22 | — | 0260-volume.js |
| encEdge | 17665 | 14 | — | 0260-volume.js |
| nearSimples | 17680 | 12 | — | 0260-volume.js |
| nearSimple | 17692 | 1 | — | 0260-volume.js |
| shiftSq | 17694 | 1 | — | 0260-volume.js |
| encValues | 17696 | 1 | — | 0260-volume.js |
| encRound | 17698 | 39 | — | 0260-volume.js |
| encRect | 17739 | 33 | — | 0260-volume.js |
| encSum | 17774 | 28 | — | 0260-volume.js |
| encNumeric | 17804 | 6 | — | 0260-volume.js |
| encText | 17811 | 12 | — | 0260-volume.js |
| encExpr | 17825 | 13 | — | 0260-volume.js |
| encIntegral | 17840 | 20 | — | 0260-volume.js |
| encRegion | 17863 | 34 | — | 0260-volume.js |
| computeEnclosed | 17898 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17988 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17989 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18002 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18014 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18035 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18037 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18137 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18210 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18227 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18227 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18229 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18236 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18251 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18259 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18265 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18299 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18309 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18321 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18405 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18411 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18420 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18492 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18494 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18503 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18528 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18559 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18625 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18645 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18658 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18669 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18670 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18676 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18726 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18727 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18733 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18757 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18766 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18797 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18804 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18807 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18814 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18832 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18836 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18860 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18867 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18872 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18873 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19057 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19070 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19120 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19128 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19144 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19178 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19196 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19197 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19204 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19210 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19222 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19227 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19242 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19261 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19282 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19332 | 10 | — | 0290-3d-plot-1.js |
| labText | 19343 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19346 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19347 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19358 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19373 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19378 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19397 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19412 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19441 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19443 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19445 | 1 | — | 0290-3d-plot-1.js |
| digits | 19447 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19457 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19461 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19468 | 29 | — | 0290-3d-plot-1.js |
| digText | 19498 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19507 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19509 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19511 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19515 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19527 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19607 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19616 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19632 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19639 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19812 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19839 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19868 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19889 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19901 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19914 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19927 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 19985 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19988 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20017 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20095 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20126 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20167 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20212 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20219 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20225 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20234 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20239 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20245 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20246 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20247 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20251 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20252 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20253 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20261 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20313 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20337 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20394 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20424 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20455 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20479 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20486 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20541 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20548 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20759 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20778 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20821 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20824 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20825 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20827 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20831 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20837 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20952 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21001 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21021 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21156 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21169 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21226 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21347 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21512 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21555 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21755 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21776 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21778 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21789 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21808 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21839 | 1 | — | 0310-3d-plot-3.js |
| pp | 21841 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21844 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21851 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21861 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21868 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21906 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21946 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21954 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21961 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21991 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21993 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22000 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22017 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22031 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22106 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22221 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22291 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22320 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22373 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22398 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22457 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22469 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22721 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22725 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23508 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23521 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23542 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23573 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23793 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23794 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23796 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23805 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23806 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23808 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23811 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23812 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23818 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23829 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23830 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23843 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23876 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23890 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23910 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23933 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23957 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23978 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23993 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24013 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24039 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24049 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24073 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24086 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24112 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24649 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24655 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24657 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24676 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24734 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24738 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24744 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24752 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24764 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24968 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24971 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24974 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24975 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24976 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25002 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25009 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25021 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25030 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25050 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25073 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25079 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25083 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25102 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25140 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25184 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25218 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25220 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25221 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25227 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25229 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25241 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25254 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25266 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25277 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25296 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25309 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25331 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25338 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25350 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25355 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25400 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25428 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25443 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25480 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25548 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25768 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25793 | 14 | — | 0380-user-definitions.js |
| noteNames | 25808 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25824 | 27 | — | 0380-user-definitions.js |
| renameDef | 25855 | 9 | — | 0380-user-definitions.js |
| defsNow | 25865 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25871 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25887 | 1 | — | 0380-user-definitions.js |
| openDefs | 25888 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26032 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26040 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26059 | 9 | — | 0390-exchange-rates.js |
| openRates | 26068 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26102 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26112 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26113 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26122 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26133 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26143 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26187 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26208 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26220 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26233 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26246 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26247 | 28 | — | 0400-history-search-selection.js |
| selKey | 26280 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26281 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26305 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26330 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26338 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26367 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26375 | 12 | — | 0400-history-search-selection.js |
| selMore | 26387 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26460 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26465 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26477 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26478 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26494 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26503 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26528 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26553 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26567 | 7 | — | 0410-memory-keys.js |
| showMemory | 26574 | 9 | — | 0410-memory-keys.js |
| memOp | 26589 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26606 | 3 | — | 0410-memory-keys.js |
| memAdd | 26609 | 16 | memory | 0410-memory-keys.js |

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
| withZeros | 35057 | 1 | — | 0550-export.js |
| histKeyExpr | 35058 | 1 | — | 0550-export.js |
| histFromComma | 35060 | 7 | — | 0550-export.js |
| histFromFile | 35071 | 6 | — | 0550-export.js |
| histExprFromFile | 35080 | 4 | — | 0550-export.js |
| histMinute | 35086 | 1 | — | 0550-export.js |
| histFileSame | 35099 | 23 | — | 0550-export.js |
| histAnswerKey | 35125 | 6 | — | 0550-export.js |
| histSameLine | 35134 | 2 | — | 0550-export.js |
| renumberRead | 35140 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35155 | 6 | — | 0550-export.js |
| parseHistoryFile | 35162 | 91 | — | 0550-export.js |
| histCsvKey | 35278 | 1 | — | 0550-export.js |
| readHistoryFile | 35287 | 85 | histPinned | 0550-export.js |
| historyFileText | 35376 | 1 | — | 0550-export.js |
| exportHistory | 35379 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35410 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35415 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35423 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35433 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35439 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35448 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35466 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35496 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35519 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35526 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35561 | 7 | — | 0570-back-pause.js |
| resetKeys | 35572 | 5 | — | 0570-back-pause.js |
| resetSheet | 35577 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35602 | 12 | — | 0570-back-pause.js |
| undoReady | 35616 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35620 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35622 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35625 | 7 | — | 0570-back-pause.js |
| resetAll | 35632 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35662 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35671 | 23 | — | 0570-back-pause.js |
| defsOf | 35694 | 1 | — | 0570-back-pause.js |
| namesGone | 35696 | 10 | — | 0570-back-pause.js |
| putBackLater | 35709 | 7 | — | 0570-back-pause.js |
| lostSheet | 35718 | 10 | — | 0570-back-pause.js |
| resetUndo | 35728 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35789 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35798 | 4 | — | 0570-back-pause.js |
| plainObj | 35802 | 1 | — | 0570-back-pause.js |
| keptInner | 35804 | 1 | — | 0570-back-pause.js |
| nameOk | 35806 | 1 | — | 0570-back-pause.js |
| textOk | 35807 | 1 | — | 0570-back-pause.js |
| defVarOk | 35808 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35809 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35812 | 2 | — | 0570-back-pause.js |
| backupValue | 35815 | 57 | — | 0570-back-pause.js |
| backupCheck | 35875 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35924 | 4 | — | 0570-back-pause.js |
| utf8Size | 35949 | 10 | — | 0570-back-pause.js |
| megabytes | 35959 | 1 | — | 0570-back-pause.js |
| groupedInt | 35960 | 1 | — | 0570-back-pause.js |
| backupOver | 35962 | 35 | — | 0570-back-pause.js |
| backupData | 35998 | 24 | — | 0570-back-pause.js |
| backupExport | 36022 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36059 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36073 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36091 | 13 | — | 0570-back-pause.js |
| backupArrived | 36105 | 7 | — | 0570-back-pause.js |
| backupSheet | 36113 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36143 | 1 | — | 0570-back-pause.js |
| defineEach | 36145 | 12 | — | 0570-back-pause.js |
| backupApply | 36157 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36208 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36209 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36242 | 3 | — | 0580-boot.js |
| activeSkin | 36245 | 1 | — | 0580-boot.js |
| skinFace | 36247 | 6 | — | 0580-boot.js |
| openSettingAt | 36254 | 8 | — | 0580-boot.js |
| openThemes | 36263 | 5 | — | 0580-boot.js |
| closeSkinTip | 36273 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36274 | 21 | skinTip | 0580-boot.js |
| tellBars | 36298 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36308 | 7 | — | 0580-boot.js |
| addKeyHint | 36316 | 4 | — | 0580-boot.js |
| syncKeyHints | 36320 | 6 | — | 0580-boot.js |
| fitKeyHints | 36328 | 13 | — | 0580-boot.js |
| applyTheme | 36342 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36373 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36397 | 20 | — | 0580-boot.js |
| chooseLanguage | 36420 | 5 | — | 0580-boot.js |
| langAutoLabel | 36426 | 5 | — | 0580-boot.js |
| langAutoNote | 36431 | 1 | — | 0580-boot.js |
| setLanguage | 36432 | 25 | — | 0580-boot.js |
| boot | 36481 | 28 | — | 0580-boot.js |
| startupMark | 36514 | 8 | — | 0580-boot.js |
| startEngine | 36522 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
