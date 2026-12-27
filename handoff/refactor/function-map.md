# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,394、ページの関数の一番上の関数 1,806、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24798 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32976 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31994 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26218 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5779 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33899 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24542 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27673 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29797 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14868 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36757 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18250 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26888 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23627 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9753 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20933 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35049 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22620 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21705 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18473 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12271 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23419 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31587 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28102 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19037 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34744 | 146 | tools | 0480-tools-1.js |
| revShells | 17729 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17993 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5075 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15572 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12441 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1896 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2891 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1717 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11495 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1903 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2396 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28283 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8868 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2858 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28396 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31866 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1900 | 57 | 2 | keepLine, releaseKept |
| histSel | 1877 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1905 | 8 | 2 | liveCell, liveCellOff |
| page | 2187 | 8 | 2 | setPage, settingsChanged |
| sugData | 13610 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1879 | 5 | 2 | memAdd, memOp |
| backupTip | 38956 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1877 | 4 | 2 | closeNews, showNews |
| fromBand | 1906 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5701 | 4 | 2 | commit, commitWork |
| stopping | 5701 | 4 | 2 | commit, commitWork |
| ansLater | 573 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39021 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 351 | 2 | 2 | hideToast, toast |
| histQuery | 1877 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1905 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1976 | 2 | 2 | autoFold, foldKeys |
| refitT | 871 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 956 | 1 | 2 | openSettings, saveSettings |
| livePending | 1904 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3620 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5701 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12930 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13610 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37650 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38264 | 1 | 2 | fileSaved, saveText |
| S | 921 | 81 | 1 | openSettings |
| NF | 988 | 46 | 1 | applyNumFmt |
| commaMode | 988 | 30 | 1 | applyNumFmt |
| engineReady | 3620 | 11 | 1 | startEngine |
| ansNos | 1735 | 10 | 1 | setAnsNos |
| PRO | 1275 | 6 | 1 | proChanged |
| dualKeys | 2396 | 6 | 1 | applyDualKeys |
| keysFolded | 2440 | 6 | 1 | foldKeys |
| rpnKeys | 2351 | 5 | 1 | buildKeypad |
| histTouching | 1919 | 4 | 1 | histTouchEnd |
| digitsSeen | 29213 | 4 | 1 | digitsMark |
| histReveal | 1909 | 3 | 1 | revealHistLine |
| pinch | 2036 | 3 | 1 | bindPinch |
| engineName | 37162 | 3 | 1 | startEngine |
| ansFromPage | 583 | 2 | 1 | setAnsFromPage |
| liveRes | 1904 | 2 | 1 | showPreview |
| progEl | 2568 | 2 | 1 | progBand |
| rpnEl | 2768 | 2 | 1 | rpnPaint |
| previewTimer | 3620 | 2 | 1 | exprChanged |
| busyTimer | 5701 | 2 | 1 | commitWork |
| flashTimer | 6072 | 2 | 1 | flashRecorded |
| iRad | 15983 | 2 | 1 | computeCurveSolid |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 341 | 1 | — | 0020-helpers.js |
| trf | 344 | 1 | — | 0020-helpers.js |
| vibrate | 349 | 1 | — | 0020-helpers.js |
| toast | 354 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 383 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 388 | 7 | toastTimer | 0020-helpers.js |
| copyText | 397 | 4 | — | 0020-helpers.js |
| openUrl | 401 | 4 | — | 0020-helpers.js |
| manualLang | 415 | 1 | — | 0020-helpers.js |
| manualUrl | 416 | 1 | — | 0020-helpers.js |
| manualPdf | 417 | 1 | — | 0020-helpers.js |
| loadManual | 418 | 11 | — | 0020-helpers.js |
| openManualWeb | 430 | 4 | — | 0020-helpers.js |
| openManual | 435 | 13 | — | 0020-helpers.js |
| renderManual | 448 | 33 | — | 0020-helpers.js |
| manualGo | 481 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 539 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 589 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 849 | 1 | — | 0040-settings.js |
| clampText | 850 | 1 | — | 0040-settings.js |
| textFactor | 851 | 1 | — | 0040-settings.js |
| textScale | 852 | 1 | — | 0040-settings.js |
| histScale | 853 | 1 | — | 0040-settings.js |
| wrapMode | 861 | 1 | — | 0040-settings.js |
| wrapChars | 862 | 1 | — | 0040-settings.js |
| applyWrap | 863 | 5 | — | 0040-settings.js |
| applyTextSize | 873 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 889 | 5 | refitT | 0040-settings.js |
| setTextFactor | 896 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 970 | 4 | — | 0050-number-format.js |
| localeFormat | 977 | 11 | — | 0050-number-format.js |
| groupLike | 995 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1010 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1050 | 14 | — | 0050-number-format.js |
| isDigit | 1064 | 1 | — | 0050-number-format.js |
| ungroupDots | 1070 | 5 | — | 0050-number-format.js |
| unApart | 1078 | 1 | — | 0050-number-format.js |
| toInternal | 1079 | 12 | — | 0050-number-format.js |
| basedPoint | 1092 | 1 | — | 0050-number-format.js |
| toDisplay | 1097 | 1 | — | 0050-number-format.js |
| answerDisplay | 1099 | 1 | — | 0050-number-format.js |
| withSigns | 1100 | 7 | — | 0050-number-format.js |
| displayed | 1107 | 8 | — | 0050-number-format.js |
| mathSource | 1132 | 13 | — | 0050-number-format.js |
| commaMath | 1146 | 17 | — | 0050-number-format.js |
| decSign | 1164 | 1 | — | 0050-number-format.js |
| digitSpaces | 1176 | 27 | — | 0050-number-format.js |
| groupedRun | 1206 | 11 | — | 0050-number-format.js |
| barsProblem | 1220 | 5 | — | 0050-number-format.js |
| formatProblem | 1226 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1276 | 8 | — | 0060-pro.js |
| proOffered | 1284 | 1 | — | 0060-pro.js |
| hasPro | 1285 | 1 | — | 0060-pro.js |
| proGate | 1356 | 6 | — | 0060-pro.js |
| maxPrecision | 1362 | 1 | — | 0060-pro.js |
| try3dLeft | 1372 | 4 | — | 0060-pro.js |
| can3d | 1376 | 1 | — | 0060-pro.js |
| may3d | 1378 | 1 | — | 0060-pro.js |
| open3dOk | 1380 | 6 | — | 0060-pro.js |
| startTry3d | 1386 | 6 | — | 0060-pro.js |
| endTry3d | 1393 | 7 | — | 0060-pro.js |
| showTry3d | 1400 | 1 | — | 0060-pro.js |
| trycadLeft | 1405 | 1 | — | 0060-pro.js |
| trycadMark | 1409 | 1 | — | 0060-pro.js |
| trycadWasOn | 1410 | 1 | — | 0060-pro.js |
| cadOk | 1411 | 12 | — | 0060-pro.js |
| endTrycad | 1423 | 6 | — | 0060-pro.js |
| left3d | 1431 | 6 | — | 0060-pro.js |
| reviewApi | 1461 | 4 | — | 0060-pro.js |
| reviewRec | 1465 | 1 | — | 0060-pro.js |
| installTime | 1473 | 6 | — | 0060-pro.js |
| reviewWhy | 1480 | 22 | — | 0060-pro.js |
| reviewMoment | 1503 | 6 | — | 0060-pro.js |
| askReview | 1509 | 6 | — | 0060-pro.js |
| reviewNote | 1515 | 1 | — | 0060-pro.js |
| noteUse | 1521 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1526 | 9 | — | 0060-pro.js |
| reviewDone | 1536 | 7 | — | 0060-pro.js |
| decimalsOnly | 1550 | 1 | — | 0060-pro.js |
| withFraction | 1552 | 1 | — | 0060-pro.js |
| optsFor | 1553 | 4 | — | 0060-pro.js |
| addNotes | 1560 | 4 | — | 0060-pro.js |
| exactBeside | 1567 | 4 | — | 0060-pro.js |
| plainerForms | 1571 | 19 | — | 0060-pro.js |
| engineOpts | 1590 | 7 | — | 0060-pro.js |
| timeLimit | 1622 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1640 | 14 | — | 0070-history.js |
| histLineCheck | 1682 | 16 | — | 0070-history.js |
| validAnsNo | 1698 | 1 | — | 0070-history.js |
| histNoOf | 1716 | 1 | — | 0070-history.js |
| numberLines | 1719 | 6 | histNo | 0070-history.js |
| ansSkip | 1734 | 1 | — | 0070-history.js |
| setAnsNos | 1743 | 4 | ansNos | 0070-history.js |
| ansOf | 1749 | 13 | — | 0070-history.js |
| ansFollowHistory | 1764 | 9 | — | 0070-history.js |
| ansOfNow | 1774 | 7 | — | 0070-history.js |
| keepAsAns | 1783 | 15 | — | 0070-history.js |
| ansAgain | 1798 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1821 | 6 | — | 0070-history.js |
| ansNowAt | 1828 | 6 | — | 0070-history.js |
| toAsk | 1849 | 1 | — | 0070-history.js |
| askUses | 1850 | 16 | — | 0070-history.js |
| saveHistoryNow | 1867 | 1 | — | 0070-history.js |
| trimHistory | 1870 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1930 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1936 | 1 | — | 0080-elements-1.js |
| histUser | 1937 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1938 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1964 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1979 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1990 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2012 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2018 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2037 | 1 | — | 0080-elements-1.js |
| pinchApply | 2040 | 9 | — | 0080-elements-1.js |
| freezeLong | 2053 | 9 | — | 0080-elements-1.js |
| thawLong | 2062 | 1 | — | 0080-elements-1.js |
| bindPinch | 2063 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2173 | 1 | — | 0080-elements-1.js |
| makeKey | 2212 | 46 | — | 0080-elements-1.js |
| bindPress | 2261 | 25 | — | 0080-elements-1.js |
| openVarPop | 2289 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2301 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2307 | 1 | — | 0080-elements-1.js |
| symPage | 2311 | 23 | — | 0080-elements-1.js |
| symFields | 2335 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2352 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2398 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2421 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2422 | 12 | — | 0080-elements-1.js |
| foldKeys | 2441 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2457 | 35 | — | 0080-elements-1.js |
| setPage | 2492 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2505 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2518 | 9 | — | 0080-elements-1.js |
| progOn | 2538 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2539 | 4 | — | 0080-elements-1.js |
| progType | 2544 | 7 | — | 0080-elements-1.js |
| progInt | 2552 | 5 | — | 0080-elements-1.js |
| progParts | 2557 | 11 | — | 0080-elements-1.js |
| progBand | 2569 | 10 | progEl | 0080-elements-1.js |
| progSave | 2579 | 1 | — | 0080-elements-1.js |
| rpnClean | 2595 | 10 | — | 0080-elements-1.js |
| rpnItem | 2606 | 8 | — | 0080-elements-1.js |
| rpnLine | 2615 | 1 | — | 0080-elements-1.js |
| rpnFill | 2617 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2624 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2631 | 1 | — | 0080-elements-1.js |
| rpnSave | 2633 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2634 | 1 | — | 0080-elements-1.js |
| rpnKey | 2638 | 7 | — | 0080-elements-1.js |
| rpnArg | 2648 | 14 | — | 0080-elements-1.js |
| rpnWork | 2665 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2675 | 1 | — | 0080-elements-1.js |
| rpnTake | 2676 | 16 | — | 0080-elements-1.js |
| rpnOp | 2692 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2717 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2728 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2739 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2745 | 7 | — | 0080-elements-1.js |
| rpnShown | 2756 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2769 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2798 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2801 | 6 | — | 0080-elements-1.js |
| progRefresh | 2808 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2813 | 37 | — | 0080-elements-1.js |
| offerUndo | 2859 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2864 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2882 | 6 | — | 0080-elements-1.js |
| nfOpts | 2892 | 1 | — | 0080-elements-1.js |
| tgt | 2896 | 1 | — | 0080-elements-1.js |
| boxed | 2896 | 1 | — | 0080-elements-1.js |
| targetChanged | 2899 | 1 | — | 0080-elements-1.js |
| boxSelected | 2901 | 1 | — | 0080-elements-1.js |
| stepOver | 2903 | 1 | — | 0080-elements-1.js |
| insert | 2904 | 34 | — | 0080-elements-1.js |
| naturalKey | 2943 | 17 | — | 0080-elements-1.js |
| naturalMove | 2962 | 11 | — | 0080-elements-1.js |
| mlOn | 2981 | 1 | — | 0080-elements-1.js |
| mlSetup | 2992 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3023 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3025 | 1 | — | 0080-elements-1.js |
| mlFromField | 3029 | 22 | — | 0080-elements-1.js |
| mlPlain | 3051 | 5 | — | 0080-elements-1.js |
| mlChanged | 3058 | 9 | — | 0080-elements-1.js |
| mlText | 3067 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3068 | 2 | — | 0080-elements-1.js |
| mlWords | 3071 | 5 | — | 0080-elements-1.js |
| mlInsert | 3077 | 14 | — | 0080-elements-1.js |
| mlAction | 3092 | 8 | — | 0080-elements-1.js |
| action | 3100 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3190 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3309 | 14 | — | 0080-elements-1.js |
| autosize | 3323 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3345 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3352 | 15 | — | 0080-elements-1.js |
| revealX | 3367 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3390 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3425 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3426 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3462 | 1 | — | 0086-key-modes.js |
| kmParen | 3464 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3470 | 5 | — | 0086-key-modes.js |
| kmBuild | 3475 | 12 | — | 0086-key-modes.js |
| firstModes | 3488 | 5 | — | 0086-key-modes.js |
| kmTitle | 3493 | 1 | — | 0086-key-modes.js |
| kmChoose | 3494 | 5 | — | 0086-key-modes.js |
| kmSet | 3499 | 4 | — | 0086-key-modes.js |
| kmSync | 3504 | 23 | — | 0086-key-modes.js |
| kmLeave | 3528 | 1 | — | 0086-key-modes.js |
| focusExpr | 3529 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3543 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3562 | 9 | — | 0090-elements-2.js |
| givenExpr | 3578 | 32 | — | 0090-elements-2.js |
| normalizeField | 3610 | 7 | — | 0090-elements-2.js |
| noteField | 3627 | 9 | — | 0090-elements-2.js |
| stepField | 3636 | 13 | — | 0090-elements-2.js |
| syncTyping | 3651 | 1 | — | 0090-elements-2.js |
| exprChanged | 3652 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3673 | 1 | — | 0090-elements-2.js |
| asRead | 3674 | 1 | — | 0090-elements-2.js |
| treeProblem | 3676 | 23 | — | 0090-elements-2.js |
| isOpen | 3700 | 1 | — | 0090-elements-2.js |
| updateMathView | 3704 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3737 | 9 | — | 0090-elements-2.js |
| mathMarks | 3749 | 9 | — | 0090-elements-2.js |
| naturalSource | 3764 | 8 | — | 0090-elements-2.js |
| revealAt | 3772 | 10 | — | 0090-elements-2.js |
| revealIn | 3783 | 5 | — | 0090-elements-2.js |
| inputNotes | 3834 | 72 | — | 0090-elements-2.js |
| withNotes | 3908 | 10 | — | 0090-elements-2.js |
| previewFor | 3920 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3945 | 9 | — | 0090-elements-2.js |
| previewRefs | 3957 | 9 | — | 0090-elements-2.js |
| stopPreview | 3968 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3969 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4008 | 17 | — | 0090-elements-2.js |
| resultOf | 4027 | 1 | — | 0090-elements-2.js |
| shownText | 4028 | 6 | — | 0090-elements-2.js |
| displayResult | 4034 | 7 | — | 0090-elements-2.js |
| typedAgain | 4045 | 5 | — | 0090-elements-2.js |
| copyResultText | 4050 | 5 | — | 0090-elements-2.js |
| latexOf | 4058 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4092 | 20 | — | 0090-elements-2.js |
| ungroupText | 4114 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4120 | 4 | — | 0090-elements-2.js |
| resultText | 4124 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4135 | 40 | — | 0090-elements-2.js |
| supText | 4188 | 1 | — | 0090-elements-2.js |
| topApprox | 4190 | 13 | — | 0090-elements-2.js |
| answerWords | 4206 | 6 | — | 0090-elements-2.js |
| resultLines | 4213 | 7 | — | 0090-elements-2.js |
| hasUnits | 4221 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4229 | 7 | — | 0090-elements-2.js |
| numberNodes | 4239 | 41 | — | 0090-elements-2.js |
| plainInto | 4281 | 14 | — | 0090-elements-2.js |
| groupText | 4301 | 14 | — | 0090-elements-2.js |
| mathWords | 4319 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4383 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4414 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4451 | 7 | — | 0090-elements-2.js |
| showResult | 4458 | 20 | — | 0090-elements-2.js |
| showReply | 4478 | 1 | — | 0090-elements-2.js |
| fitLines | 4481 | 34 | — | 0090-elements-2.js |
| isMathWord | 4518 | 1 | — | 0090-elements-2.js |
| mathResult | 4521 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4732 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4733 | 6 | — | 0090-elements-2.js |
| argName | 4819 | 8 | — | 0090-elements-2.js |
| argNames | 4827 | 1 | — | 0090-elements-2.js |
| kindText | 4828 | 7 | — | 0090-elements-2.js |
| localMessage | 4837 | 16 | — | 0090-elements-2.js |
| sayable | 4861 | 1 | — | 0090-elements-2.js |
| POLE | 4862 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4863 | 1 | — | 0090-elements-2.js |
| typedCall | 4865 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4869 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4880 | 1 | — | 0100-giac-1.js |
| casKind | 4884 | 4 | — | 0100-giac-1.js |
| lateReply | 4888 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4890 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4903 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4904 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4914 | 7 | — | 0100-giac-1.js |
| casHint | 4922 | 13 | — | 0100-giac-1.js |
| casLoad | 4938 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4942 | 9 | — | 0100-giac-1.js |
| casFailText | 4953 | 1 | — | 0100-giac-1.js |
| casPlain | 4960 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4961 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4966 | 6 | — | 0100-giac-1.js |
| casChecks | 4975 | 1 | — | 0100-giac-1.js |
| casSame | 4976 | 1 | — | 0100-giac-1.js |
| casClose | 4976 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4977 | 1 | — | 0100-giac-1.js |
| casCheck | 4977 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4984 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5014 | 21 | — | 0100-giac-1.js |
| casAngled | 5040 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5046 | 16 | — | 0100-giac-1.js |
| casSigned | 5065 | 9 | — | 0100-giac-1.js |
| casTry | 5075 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5223 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5246 | 65 | — | 0100-giac-1.js |
| whyNone | 5312 | 6 | — | 0100-giac-1.js |
| topArgs | 5319 | 10 | — | 0100-giac-1.js |
| orderNote | 5331 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5334 | 1 | — | 0100-giac-1.js |
| engineForm | 5335 | 1 | — | 0100-giac-1.js |
| exactAgain | 5346 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5357 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5395 | 15 | — | 0100-giac-1.js |
| quantityName | 5410 | 1 | — | 0100-giac-1.js |
| dimText | 5412 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5424 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5434 | 11 | — | 0100-giac-1.js |
| targetOf | 5446 | 19 | — | 0100-giac-1.js |
| dimSum | 5466 | 1 | — | 0100-giac-1.js |
| powersOf | 5467 | 1 | — | 0100-giac-1.js |
| sourceOf | 5469 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5488 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5489 | 1 | — | 0100-giac-1.js |
| otherKind | 5490 | 1 | — | 0100-giac-1.js |
| nearKind | 5493 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5551 | 25 | — | 0100-giac-1.js |
| showPreview | 5584 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5596 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5597 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5598 | 39 | — | 0100-giac-1.js |
| inchHint | 5640 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5654 | 1 | — | 0100-giac-1.js |
| symbolNote | 5657 | 21 | — | 0100-giac-1.js |
| inNote | 5679 | 4 | — | 0100-giac-1.js |
| inchNote | 5683 | 10 | — | 0100-giac-1.js |
| cutMessage | 5694 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5716 | 1 | — | 0100-giac-1.js |
| fieldStep | 5717 | 1 | — | 0100-giac-1.js |
| later | 5718 | 1 | — | 0100-giac-1.js |
| waits | 5719 | 1 | — | 0100-giac-1.js |
| commit | 5740 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5759 | 5 | — | 0100-giac-1.js |
| unanswered | 5766 | 7 | — | 0100-giac-1.js |
| exactCame | 5776 | 3 | — | 0100-giac-1.js |
| commitWork | 5779 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6064 | 1 | — | 0100-giac-1.js |
| keptStale | 6065 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6069 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6073 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6083 | 12 | — | 0100-giac-1.js |
| keepLine | 6095 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6136 | 20 | — | 0100-giac-1.js |
| releaseKept | 6158 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6190 | 1 | — | 0100-giac-1.js |
| keptCut | 6197 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6248 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6273 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6306 | 16 | — | 0100-giac-1.js |
| definitionKept | 6324 | 23 | — | 0100-giac-1.js |
| definitionMade | 6347 | 11 | — | 0100-giac-1.js |
| setInput | 6358 | 12 | — | 0100-giac-1.js |
| hasAns | 6376 | 1 | — | 0110-giac-2.js |
| ansResolved | 6377 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6398 | 7 | — | 0110-giac-2.js |
| announce | 6430 | 7 | — | 0110-giac-2.js |
| formBoxes | 6463 | 1 | — | 0110-giac-2.js |
| cfRow | 6465 | 1 | — | 0110-giac-2.js |
| cfCol | 6466 | 1 | — | 0110-giac-2.js |
| cfOp | 6467 | 1 | — | 0110-giac-2.js |
| cfBig | 6468 | 1 | — | 0110-giac-2.js |
| cfT | 6469 | 1 | — | 0110-giac-2.js |
| cfLbl | 6470 | 1 | — | 0110-giac-2.js |
| textWidth | 6570 | 1 | — | 0110-giac-2.js |
| cfTeX | 6572 | 1 | — | 0110-giac-2.js |
| renderTeX | 6573 | 4 | — | 0110-giac-2.js |
| scanBox | 6581 | 11 | — | 0110-giac-2.js |
| boxText | 6593 | 5 | — | 0110-giac-2.js |
| asUnknown | 6601 | 5 | — | 0110-giac-2.js |
| formUnknown | 6609 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6611 | 9 | — | 0110-giac-2.js |
| formVar | 6621 | 5 | — | 0110-giac-2.js |
| formValue | 6626 | 10 | — | 0110-giac-2.js |
| eqNames | 6637 | 4 | — | 0110-giac-2.js |
| countEq | 6641 | 1 | — | 0110-giac-2.js |
| formProblems | 6643 | 36 | — | 0110-giac-2.js |
| formMissing | 6680 | 9 | — | 0110-giac-2.js |
| openForm | 6690 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6813 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6875 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6899 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6949 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6953 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6988 | 7 | — | 0110-giac-2.js |
| showCellPos | 6995 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7000 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7029 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7039 | 1 | — | 0110-giac-2.js |
| buildEquations | 7040 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7074 | 2 | — | 0110-giac-2.js |
| removeEquation | 7076 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7087 | 6 | — | 0110-giac-2.js |
| eqSide | 7094 | 5 | — | 0110-giac-2.js |
| solveExpr | 7099 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7113 | 4 | — | 0110-giac-2.js |
| closeForm | 7117 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7129 | 4 | — | 0110-giac-2.js |
| focusBox | 7136 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7145 | 11 | — | 0110-giac-2.js |
| formEnter | 7159 | 17 | — | 0110-giac-2.js |
| formChanged | 7176 | 68 | — | 0110-giac-2.js |
| revealResult | 7248 | 14 | — | 0110-giac-2.js |
| formInsert | 7263 | 17 | — | 0110-giac-2.js |
| formCalculate | 7280 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7313 | 8 | — | 0110-giac-2.js |
| formRestore | 7321 | 8 | — | 0110-giac-2.js |
| formRemember | 7330 | 19 | — | 0110-giac-2.js |
| keepDraft | 7352 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7357 | 5 | — | 0110-giac-2.js |
| formStep | 7363 | 14 | — | 0110-giac-2.js |
| formClear | 7377 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7388 | 23 | — | 0110-giac-2.js |
| matrixCells | 7412 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7422 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7435 | 8 | — | 0110-giac-2.js |
| tableIn | 7452 | 18 | — | 0110-giac-2.js |
| splitRow | 7470 | 1 | — | 0110-giac-2.js |
| pasteValue | 7486 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7494 | 10 | — | 0110-giac-2.js |
| pastedValues | 7505 | 7 | — | 0110-giac-2.js |
| pastedCells | 7513 | 8 | — | 0110-giac-2.js |
| pasteText | 7523 | 6 | — | 0110-giac-2.js |
| clipApi | 7532 | 1 | — | 0110-giac-2.js |
| clipShow | 7535 | 4 | — | 0110-giac-2.js |
| clipLook | 7539 | 8 | — | 0110-giac-2.js |
| clipPaste | 7547 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7560 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7629 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7638 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7667 | 27 | — | 0110-giac-2.js |
| parseBlock | 7695 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7709 | 21 | — | 0110-giac-2.js |
| formPaste | 7730 | 28 | — | 0110-giac-2.js |
| splitTop | 7760 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7771 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7814 | 9 | — | 0110-giac-2.js |
| hasX | 7829 | 1 | — | 0110-giac-2.js |
| r6 | 7830 | 1 | — | 0110-giac-2.js |
| eqVars | 7831 | 4 | — | 0110-giac-2.js |
| formGraphable | 7835 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7855 | 12 | — | 0110-giac-2.js |
| around | 7867 | 1 | — | 0110-giac-2.js |
| pairText | 7869 | 1 | — | 0110-giac-2.js |
| formGraph | 7870 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7954 | 11 | — | 0120-giac-3.js |
| plotSystem | 7966 | 15 | — | 0120-giac-3.js |
| matrixRows | 7992 | 15 | — | 0120-giac-3.js |
| graphRoute | 8007 | 39 | — | 0120-giac-3.js |
| graphOf | 8046 | 23 | — | 0120-giac-3.js |
| graphLabel | 8070 | 2 | — | 0120-giac-3.js |
| plottable | 8077 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8086 | 1 | — | 0120-giac-3.js |
| beforeClose | 8088 | 4 | — | 0120-giac-3.js |
| selectBox | 8094 | 17 | — | 0120-giac-3.js |
| firstPart | 8113 | 1 | — | 0120-giac-3.js |
| referenceParts | 8127 | 1 | — | 0120-giac-3.js |
| referenceText | 8128 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8129 | 1 | — | 0120-giac-3.js |
| lineRefs | 8131 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8132 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8159 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8181 | 1 | — | 0120-giac-3.js |
| asValue | 8184 | 1 | — | 0120-giac-3.js |
| refsPut | 8186 | 23 | — | 0120-giac-3.js |
| putAns | 8215 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8226 | 1 | — | 0120-giac-3.js |
| isOwnName | 8237 | 1 | — | 0120-giac-3.js |
| ansApart | 8238 | 1 | — | 0120-giac-3.js |
| ansFixed | 8239 | 12 | — | 0120-giac-3.js |
| ansNot | 8251 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8265 | 1 | — | 0120-giac-3.js |
| hasConstant | 8298 | 4 | — | 0120-giac-3.js |
| rowValue | 8303 | 9 | — | 0120-giac-3.js |
| wrapValue | 8317 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8320 | 7 | — | 0120-giac-3.js |
| roundHowText | 8328 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8334 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8340 | 1 | — | 0120-giac-3.js |
| sureZeros | 8345 | 5 | — | 0120-giac-3.js |
| farFrom | 8351 | 8 | — | 0120-giac-3.js |
| halfUlp | 8360 | 1 | — | 0120-giac-3.js |
| keptValue | 8368 | 11 | — | 0120-giac-3.js |
| applyUnc | 8381 | 1 | — | 0120-giac-3.js |
| settlePM | 8386 | 1 | — | 0120-giac-3.js |
| settleUnc | 8391 | 24 | — | 0120-giac-3.js |
| pmRight | 8432 | 1 | — | 0120-giac-3.js |
| lossKind | 8433 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8448 | 1 | — | 0120-giac-3.js |
| lossFound | 8452 | 18 | — | 0120-giac-3.js |
| settleLoss | 8472 | 35 | — | 0120-giac-3.js |
| lossPreview | 8509 | 6 | — | 0120-giac-3.js |
| decParts | 8517 | 1 | — | 0120-giac-3.js |
| sigDigits | 8519 | 1 | — | 0120-giac-3.js |
| roundSig | 8521 | 1 | — | 0120-giac-3.js |
| decAgree | 8523 | 1 | — | 0120-giac-3.js |
| curPrecision | 8525 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8529 | 1 | — | 0120-giac-3.js |
| ansBack | 8545 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8563 | 1 | — | 0120-giac-3.js |
| bigGet | 8569 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8572 | 1 | — | 0120-giac-3.js |
| bigTried | 8573 | 1 | — | 0120-giac-3.js |
| hpGet | 8574 | 1 | — | 0120-giac-3.js |
| selUnc | 8578 | 5 | — | 0120-giac-3.js |
| lineUsable | 8584 | 1 | — | 0120-giac-3.js |
| refApprox | 8586 | 7 | — | 0120-giac-3.js |
| refineRefs | 8597 | 36 | — | 0120-giac-3.js |
| askExact | 8643 | 8 | — | 0120-giac-3.js |
| askValue | 8651 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8667 | 23 | — | 0120-giac-3.js |
| knowSure | 8692 | 26 | — | 0120-giac-3.js |
| sureRefs | 8719 | 6 | — | 0120-giac-3.js |
| lineAgain | 8730 | 1 | — | 0120-giac-3.js |
| ungrouped | 8731 | 1 | — | 0120-giac-3.js |
| bigExact | 8732 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8773 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8785 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8791 | 4 | — | 0120-giac-3.js |
| insertResult | 8796 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8835 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8844 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8846 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8852 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8853 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8861 | 1 | — | 0120-giac-3.js |
| renderHistory | 8869 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8908 | 4 | — | 0120-giac-3.js |
| drawOlder | 8912 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8927 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8931 | 12 | — | 0120-giac-3.js |
| historyItem | 8944 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9007 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9033 | 16 | — | 0120-giac-3.js |
| oneItems | 9056 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9057 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9058 | 11 | — | 0120-giac-3.js |
| oneLines | 9069 | 14 | — | 0120-giac-3.js |
| edgeFade | 9085 | 6 | — | 0120-giac-3.js |
| fadeSel | 9095 | 1 | — | 0120-giac-3.js |
| fadesIn | 9096 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9109 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9121 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9152 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9204 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9205 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9213 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9248 | 1 | — | 0120-giac-3.js |
| historyMenu | 9249 | 93 | — | 0120-giac-3.js |
| functionOfX | 9345 | 8 | — | 0120-giac-3.js |
| outerParens | 9354 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9373 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9432 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9442 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9452 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9465 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9470 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9482 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9484 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9497 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9500 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9520 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9526 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9527 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9534 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9564 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9565 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9569 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9587 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9705 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9753 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9944 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10006 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10041 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10062 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11176 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11190 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11193 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11199 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11200 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11217 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11221 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11222 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11234 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11244 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11306 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11346 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11479 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11521 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11528 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11529 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11541 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11542 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11543 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11544 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11550 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11576 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11590 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11597 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11613 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11682 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11724 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11733 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11742 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11751 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11761 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11777 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11785 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11791 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11807 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11812 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11824 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11825 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11827 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11830 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11836 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11849 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11850 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11852 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11859 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11880 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11891 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11896 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11917 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11927 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11937 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11944 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11952 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11953 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12002 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12006 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12016 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12065 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12083 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12084 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12085 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12086 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12089 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12094 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12101 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12104 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12117 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12119 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12130 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12138 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12166 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12168 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12182 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12198 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12232 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12246 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12253 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12254 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12266 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12271 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12433 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12443 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12461 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12470 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12491 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12497 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12518 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12524 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12534 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12549 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12581 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12586 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12625 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12655 | 4 | — | 0150-a-line-of-the.js |
| layers | 12659 | 17 | — | 0150-a-line-of-the.js |
| panel | 12678 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12723 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12798 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12806 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12823 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12874 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12904 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12931 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12936 | 14 | — | 0160-examples.js |
| runStarter | 12950 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12960 | 1 | — | 0160-examples.js |
| useExample | 13102 | 4 | — | 0160-examples.js |
| openExamples | 13106 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13142 | 8 | — | 0170-catalogs.js |
| readCatalog | 13157 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13223 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13231 | 7 | — | 0170-catalogs.js |
| catName | 13279 | 1 | — | 0170-catalogs.js |
| openCatalog | 13449 | 68 | — | 0170-catalogs.js |
| localName | 13522 | 8 | — | 0170-catalogs.js |
| catalogRow | 13530 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13570 | 6 | — | 0170-catalogs.js |
| argSep | 13578 | 1 | — | 0170-catalogs.js |
| syntaxText | 13579 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13590 | 4 | — | 0170-catalogs.js |
| useItem | 13594 | 5 | — | 0170-catalogs.js |
| unitText | 13637 | 5 | — | 0170-catalogs.js |
| loadSugData | 13642 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13649 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13677 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13693 | 15 | — | 0170-catalogs.js |
| unitsIn | 13710 | 14 | — | 0170-catalogs.js |
| unitNote | 13724 | 1 | — | 0170-catalogs.js |
| conversionChips | 13762 | 13 | — | 0170-catalogs.js |
| nameChips | 13777 | 40 | — | 0170-catalogs.js |
| unitCategory | 13818 | 4 | — | 0170-catalogs.js |
| showSuggest | 13822 | 11 | — | 0170-catalogs.js |
| applySuggest | 13834 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13861 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13903 | 62 | — | 0170-catalogs.js |
| argContext | 13971 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13989 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14026 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14058 | 1 | — | 0180-plot.js |
| topParts | 14060 | 12 | — | 0180-plot.js |
| topEquals | 14073 | 9 | — | 0180-plot.js |
| polarText | 14083 | 1 | — | 0180-plot.js |
| lineItems | 14085 | 28 | — | 0180-plot.js |
| equal2dKey | 14117 | 1 | — | 0180-plot.js |
| equal2dFor | 14118 | 9 | — | 0180-plot.js |
| plotItems | 14127 | 7 | — | 0180-plot.js |
| itemDefines | 14137 | 1 | — | 0180-plot.js |
| boxKind | 14152 | 1 | — | 0180-plot.js |
| tRange | 14154 | 1 | — | 0180-plot.js |
| sampleCurve | 14156 | 28 | — | 0180-plot.js |
| marchCells | 14186 | 48 | — | 0180-plot.js |
| gridAxis | 14234 | 1 | — | 0180-plot.js |
| computeImplicit | 14236 | 50 | — | 0180-plot.js |
| implicitWindow | 14287 | 8 | — | 0180-plot.js |
| shownExpr | 14298 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14310 | 1 | — | 0190-sliders.js |
| fkLetters | 14313 | 4 | — | 0190-sliders.js |
| sliderLetters | 14317 | 10 | — | 0190-sliders.js |
| withSliders | 14328 | 4 | — | 0190-sliders.js |
| sliderOf | 14335 | 9 | — | 0190-sliders.js |
| sliderSet | 14344 | 5 | — | 0190-sliders.js |
| sliderValues | 14349 | 5 | — | 0190-sliders.js |
| sliderShown | 14354 | 1 | — | 0190-sliders.js |
| sliderBox | 14357 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14485 | 22 | — | 0190-sliders.js |
| sliderGif | 14509 | 39 | — | 0190-sliders.js |
| frameWithBand | 14549 | 12 | — | 0190-sliders.js |
| closedCurve | 14563 | 6 | — | 0190-sliders.js |
| selfCrossings | 14575 | 35 | — | 0190-sliders.js |
| crossesItself | 14610 | 40 | — | 0190-sliders.js |
| polarCover | 14659 | 42 | — | 0190-sliders.js |
| overlapShare | 14701 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14741 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14772 | 1 | — | 0190-sliders.js |
| curveValue | 14773 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14794 | 23 | — | 0190-sliders.js |
| computeCurves | 14817 | 12 | — | 0190-sliders.js |
| curvesBox | 14830 | 8 | — | 0190-sliders.js |
| drawCurves | 14838 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14858 | 10 | — | 0190-sliders.js |
| openPlot | 14868 | 213 | — | 0190-sliders.js |
| openPlotWith | 15089 | 30 | — | 0190-sliders.js |
| askEngine | 15124 | 4 | — | 0190-sliders.js |
| askNumber | 15133 | 4 | — | 0190-sliders.js |
| askText | 15139 | 1 | — | 0190-sliders.js |
| withoutC | 15143 | 8 | — | 0190-sliders.js |
| applyPending | 15152 | 45 | — | 0190-sliders.js |
| compute | 15197 | 98 | — | 0190-sliders.js |
| autoView | 15295 | 50 | — | 0190-sliders.js |
| ctlRoom | 15346 | 4 | — | 0190-sliders.js |
| withoutRoom | 15351 | 5 | — | 0190-sliders.js |
| gifRoom | 15357 | 5 | — | 0190-sliders.js |
| niceStep | 15362 | 6 | — | 0190-sliders.js |
| fmt | 15369 | 7 | — | 0190-sliders.js |
| gridValues | 15378 | 8 | — | 0190-sliders.js |
| viewOk | 15387 | 4 | — | 0190-sliders.js |
| draw | 15391 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15502 | 27 | — | 0190-sliders.js |
| shortValue | 15531 | 10 | — | 0190-sliders.js |
| zoom | 15541 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15572 | 134 | — | 0190-sliders.js |
| showPoint | 15706 | 22 | — | 0190-sliders.js |
| setItems | 15729 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15761 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15809 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15810 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15815 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15831 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15835 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15836 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15851 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15880 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15894 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15919 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15981 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15986 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15987 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15989 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15993 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16005 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16019 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16025 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16034 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16060 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16078 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16102 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16114 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16123 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16126 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16128 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16136 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16156 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16179 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16187 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16189 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16203 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16229 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16231 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16237 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16259 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16261 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16281 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16304 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16310 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16317 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16339 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16370 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16376 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16386 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16418 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16438 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16440 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16450 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16468 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16476 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16483 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16500 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16512 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16525 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16527 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16532 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16538 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16539 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16541 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16542 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16549 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16559 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16567 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16619 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16640 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16645 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16653 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16668 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16700 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16769 | 65 | — | 0230-area.js |
| syncAreaBox | 16835 | 8 | — | 0230-area.js |
| setAreaOpen | 16845 | 11 | — | 0230-area.js |
| revToggled | 16858 | 11 | — | 0230-area.js |
| revFailed | 16877 | 6 | — | 0230-area.js |
| revLit | 16883 | 1 | — | 0230-area.js |
| revTo3d | 16884 | 25 | — | 0230-area.js |
| revHint | 16911 | 13 | — | 0230-area.js |
| revReady | 16926 | 7 | — | 0230-area.js |
| buildShapes | 16937 | 27 | — | 0230-area.js |
| buildShapes2d | 16964 | 1 | — | 0230-area.js |
| drawShape2d | 16967 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16979 | 23 | — | 0230-area.js |
| areaG | 17002 | 1 | — | 0230-area.js |
| areaTyped | 17006 | 1 | — | 0230-area.js |
| areaPairChanged | 17007 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17079 | 16 | — | 0230-area.js |
| findCrossings | 17099 | 44 | — | 0230-area.js |
| crossingsOver | 17146 | 12 | — | 0230-area.js |
| short | 17159 | 1 | — | 0230-area.js |
| splitRoots | 17161 | 8 | — | 0230-area.js |
| computeArea | 17172 | 12 | — | 0230-area.js |
| areaNotDrawn | 17185 | 10 | — | 0230-area.js |
| areaKey | 17196 | 4 | — | 0230-area.js |
| showAreaMode | 17200 | 7 | — | 0230-area.js |
| setAreaMode | 17207 | 11 | — | 0230-area.js |
| revealArea | 17219 | 9 | — | 0230-area.js |
| computeAreaOnly | 17229 | 95 | — | 0230-area.js |
| seriesY | 17326 | 11 | — | 0230-area.js |
| drawArea | 17337 | 88 | — | 0230-area.js |
| fmtK | 17426 | 5 | — | 0230-area.js |
| revState | 17432 | 4 | — | 0230-area.js |
| revUndoable | 17436 | 12 | — | 0230-area.js |
| revRestore | 17448 | 7 | — | 0230-area.js |
| revOpen | 17456 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17475 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17476 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17478 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17483 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17495 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17498 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17511 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17526 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17575 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17582 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17589 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17600 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17623 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17644 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17658 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17668 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17672 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17727 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17729 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17875 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17902 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17993 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18139 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18171 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18184 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18200 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18201 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18203 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18215 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18228 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18235 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18239 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18250 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18456 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18473 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18639 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18657 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18660 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18684 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18704 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18711 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18736 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18749 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18815 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18928 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18963 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18976 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19006 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19028 | 1 | — | 0260-volume.js |
| shapeTo3d | 19030 | 7 | — | 0260-volume.js |
| buildVolume3d | 19037 | 146 | — | 0260-volume.js |
| volumeAuto | 19185 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19197 | 7 | — | 0260-volume.js |
| drawSphere | 19206 | 26 | — | 0260-volume.js |
| clearVolume | 19233 | 8 | — | 0260-volume.js |
| setVolumeShade | 19243 | 15 | — | 0260-volume.js |
| solidNow | 19266 | 7 | — | 0260-volume.js |
| showSolidValues | 19273 | 17 | — | 0260-volume.js |
| solidRefresh | 19291 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19296 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19303 | 30 | — | 0260-volume.js |
| volumeSetup | 19334 | 10 | — | 0260-volume.js |
| realRegion | 19354 | 10 | — | 0260-volume.js |
| findRealRegion | 19364 | 58 | — | 0260-volume.js |
| signChanges | 19423 | 9 | — | 0260-volume.js |
| polar | 19432 | 1 | — | 0260-volume.js |
| regionExpr | 19435 | 6 | — | 0260-volume.js |
| regionNumeric | 19443 | 10 | — | 0260-volume.js |
| regionDigits | 19454 | 1 | — | 0260-volume.js |
| regionExact | 19460 | 1 | — | 0260-volume.js |
| regionIntegral | 19463 | 8 | — | 0260-volume.js |
| aboutValue | 19472 | 1 | — | 0260-volume.js |
| computeVolume | 19475 | 32 | — | 0260-volume.js |
| encOffer | 19510 | 9 | — | 0260-volume.js |
| computeSurface | 19521 | 71 | — | 0260-volume.js |
| encD | 19615 | 1 | — | 0260-volume.js |
| encGrid | 19617 | 5 | — | 0260-volume.js |
| encParts | 19623 | 22 | — | 0260-volume.js |
| encEdge | 19647 | 14 | — | 0260-volume.js |
| nearSimples | 19662 | 12 | — | 0260-volume.js |
| nearSimple | 19674 | 1 | — | 0260-volume.js |
| shiftSq | 19676 | 1 | — | 0260-volume.js |
| encValues | 19678 | 1 | — | 0260-volume.js |
| encRound | 19680 | 39 | — | 0260-volume.js |
| encRect | 19721 | 33 | — | 0260-volume.js |
| encSum | 19756 | 28 | — | 0260-volume.js |
| encNumeric | 19786 | 6 | — | 0260-volume.js |
| encText | 19793 | 12 | — | 0260-volume.js |
| encExpr | 19807 | 13 | — | 0260-volume.js |
| encIntegral | 19822 | 20 | — | 0260-volume.js |
| encRegion | 19845 | 34 | — | 0260-volume.js |
| computeEnclosed | 19880 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19970 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19971 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19984 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19996 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20017 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20019 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20119 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20192 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20209 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20209 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20211 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20219 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20234 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20242 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20248 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20283 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20293 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20305 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20389 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20395 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20404 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20483 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20485 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20494 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20519 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20550 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20616 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20636 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20649 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20660 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20661 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20667 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20725 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20726 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20726 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20727 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20728 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20729 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20730 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20767 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20781 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20782 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20788 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20812 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20821 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20856 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20863 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20866 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20873 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20891 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20898 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20926 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20932 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20933 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21123 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21136 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21186 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21194 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21210 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21244 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21262 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21263 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21270 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21276 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21288 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21293 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21308 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21327 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21348 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21398 | 10 | — | 0290-3d-plot-1.js |
| labText | 21409 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21412 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21413 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21424 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21439 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21444 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21463 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21478 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21507 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21509 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21511 | 1 | — | 0290-3d-plot-1.js |
| digits | 21513 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21523 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21527 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21534 | 29 | — | 0290-3d-plot-1.js |
| digText | 21564 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21573 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21575 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21577 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21581 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21593 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21673 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21682 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21698 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21705 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21878 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21905 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21934 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21955 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21967 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21980 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21993 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22051 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22054 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22083 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22161 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22192 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22233 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22278 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22285 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22291 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22300 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22305 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22311 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22312 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22313 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22317 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22318 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22319 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22327 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22379 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22403 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22460 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22490 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22523 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22547 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22554 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22613 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22620 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22831 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22850 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22893 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22896 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22897 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22899 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22903 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22909 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23024 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23073 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23093 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23228 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23241 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23298 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23419 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23584 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23627 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23828 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23849 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23851 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23862 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23881 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23912 | 1 | — | 0310-3d-plot-3.js |
| pp | 23914 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23917 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23924 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23934 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23941 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23979 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24019 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24027 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24034 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24064 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24066 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24073 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24090 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24104 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24179 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24294 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24364 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24393 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24446 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24471 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24530 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24542 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24794 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24798 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25585 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25598 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25619 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25650 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25870 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25871 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25873 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25882 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25883 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25885 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25888 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25889 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25895 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25906 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25907 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25920 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25953 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25967 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25987 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26010 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26034 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26054 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26071 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26076 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26082 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26096 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26097 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26114 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26140 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26154 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26178 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26191 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26218 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26762 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26768 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26772 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26773 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26774 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26780 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26799 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26857 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26861 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26867 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26875 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26888 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27093 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27150 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27153 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27156 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27157 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27158 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27184 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27191 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27203 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27212 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27232 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27255 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27261 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27265 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27284 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27322 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27366 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27400 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27402 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27403 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27409 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27411 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27423 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27436 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27448 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27459 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27478 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27491 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27513 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27520 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27532 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27537 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27582 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27610 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27625 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27673 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27921 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27946 | 14 | — | 0380-user-definitions.js |
| noteNames | 27961 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27980 | 8 | — | 0380-user-definitions.js |
| noArgument | 27989 | 1 | — | 0380-user-definitions.js |
| savedForm | 27991 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27996 | 30 | — | 0380-user-definitions.js |
| renameDef | 28030 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28041 | 5 | — | 0380-user-definitions.js |
| defsNow | 28079 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28085 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28101 | 1 | — | 0380-user-definitions.js |
| openDefs | 28102 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28257 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28265 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28284 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28312 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28322 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28323 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28332 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28343 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28353 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28397 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28418 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28430 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28443 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28456 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28457 | 28 | — | 0400-history-search-selection.js |
| selKey | 28490 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28491 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28515 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28540 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28548 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28577 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28584 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28598 | 15 | — | 0400-history-search-selection.js |
| selMore | 28613 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28686 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28691 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28703 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28704 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28720 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28729 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28759 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28773 | 7 | — | 0410-memory-keys.js |
| showMemory | 28780 | 11 | — | 0410-memory-keys.js |
| memOp | 28797 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28816 | 1 | — | 0410-memory-keys.js |
| memRecall | 28825 | 3 | — | 0410-memory-keys.js |
| memAdd | 28830 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28900 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28914 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28931 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28936 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28953 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28963 | 5 | — | 0420-what-is-new.js |
| CARDS | 28970 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28978 | 5 | — | 0420-what-is-new.js |
| closeNews | 28985 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28986 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29030 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29053 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29054 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29057 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29068 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29070 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29098 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29104 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29112 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29117 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29126 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29176 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29178 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29194 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29204 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29214 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29222 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29224 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29245 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29267 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29285 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29294 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29311 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29314 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29320 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29329 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29339 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29350 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29375 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29379 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29386 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29407 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29408 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29422 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29428 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29434 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29449 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29553 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29560 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29588 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29594 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29603 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29610 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29617 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29623 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29628 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29633 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29634 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29635 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29644 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29649 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29660 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29667 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29691 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29694 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29711 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29742 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29752 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29757 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29760 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29763 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29767 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29778 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29797 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30019 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30036 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30038 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30046 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30050 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30057 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30066 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30073 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30080 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30103 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30104 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30108 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30120 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30134 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30196 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30229 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30316 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30329 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30366 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30368 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30370 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30373 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30380 | 1 | — | 0440-everyday-calculations.js |
| grown | 30383 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30385 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30464 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30466 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30505 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30512 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30514 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30515 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30517 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30517 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30519 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30521 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30524 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30528 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30528 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30530 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30531 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30532 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30534 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30536 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30549 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30553 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30554 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30558 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30617 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30627 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30637 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30735 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30809 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30858 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30935 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30979 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30989 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31049 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31056 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31058 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31078 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31079 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31080 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31082 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31085 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31086 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31132 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31147 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31151 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31157 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31163 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31210 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31226 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31228 | 5 | — | 0460-statistics-1.js |
| statNum | 31234 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31249 | 5 | — | 0460-statistics-1.js |
| statVal | 31258 | 4 | — | 0460-statistics-1.js |
| statPlain | 31270 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31281 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31293 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31305 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31318 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31325 | 4 | — | 0460-statistics-1.js |
| statMedian | 31335 | 1 | — | 0460-statistics-1.js |
| statSum | 31339 | 5 | — | 0460-statistics-1.js |
| statOne | 31345 | 17 | — | 0460-statistics-1.js |
| allSame | 31365 | 1 | — | 0460-statistics-1.js |
| statLine | 31368 | 17 | — | 0460-statistics-1.js |
| statR2 | 31387 | 10 | — | 0460-statistics-1.js |
| statModels | 31398 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31515 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31529 | 1 | — | 0460-statistics-1.js |
| notePut | 31530 | 1 | — | 0460-statistics-1.js |
| noteSum | 31531 | 1 | — | 0460-statistics-1.js |
| cellPut | 31534 | 1 | — | 0460-statistics-1.js |
| cellSum | 31535 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31536 | 21 | — | 0460-statistics-1.js |
| slipKey | 31585 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31587 | 155 | — | 0460-statistics-1.js |
| importDecode | 31759 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31777 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31798 | 7 | — | 0460-statistics-1.js |
| importParse | 31806 | 33 | — | 0460-statistics-1.js |
| importFailText | 31839 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31853 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31868 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31944 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31968 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31974 | 2 | — | 0460-statistics-1.js |
| noteWord | 31978 | 1 | — | 0460-statistics-1.js |
| noteUses | 31980 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31994 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32684 | 9 | — | 0470-statistics-2.js |
| DISTS | 32694 | 7 | — | 0470-statistics-2.js |
| distCheck | 32703 | 7 | — | 0470-statistics-2.js |
| distPdf | 32711 | 14 | — | 0470-statistics-2.js |
| distMoments | 32746 | 7 | — | 0470-statistics-2.js |
| distRange | 32753 | 8 | — | 0470-statistics-2.js |
| distExpr | 32767 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32782 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32802 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32845 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32873 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32889 | 8 | — | 0470-statistics-2.js |
| tickNum | 32897 | 1 | — | 0470-statistics-2.js |
| binStep | 32901 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32912 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32914 | 1 | — | 0470-statistics-2.js |
| statsNow | 32920 | 1 | — | 0470-statistics-2.js |
| statsWith | 32927 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32939 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32962 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32976 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33730 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33736 | 5 | — | 0470-statistics-2.js |
| unitKind | 33754 | 1 | — | 0470-statistics-2.js |
| convUnits | 33757 | 1 | — | 0470-statistics-2.js |
| unitShort | 33759 | 1 | — | 0470-statistics-2.js |
| unitName | 33761 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33763 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33764 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33766 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33768 | 4 | — | 0470-statistics-2.js |
| plainText | 33778 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33780 | 6 | — | 0470-statistics-2.js |
| currencySign | 33787 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33794 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33800 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33802 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33805 | 1 | — | 0470-statistics-2.js |
| unitParts | 33807 | 13 | — | 0470-statistics-2.js |
| unitWords | 33821 | 1 | — | 0470-statistics-2.js |
| unitFind | 33823 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33845 | 33 | — | 0470-statistics-2.js |
| openConverter | 33880 | 5 | — | 0470-statistics-2.js |
| convertPane | 33892 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33899 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34363 | 1 | — | 0480-tools-1.js |
| toolMatches | 34364 | 6 | — | 0480-tools-1.js |
| toolTexts | 34375 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34388 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34397 | 4 | — | 0480-tools-1.js |
| toolMoment | 34406 | 1 | — | 0480-tools-1.js |
| toolCopy | 34407 | 1 | — | 0480-tools-1.js |
| toolKeep | 34408 | 1 | — | 0480-tools-1.js |
| toolMemo | 34410 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34411 | 1 | — | 0480-tools-1.js |
| itApi | 34412 | 8 | — | 0480-tools-1.js |
| loadCAD | 34421 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34427 | 4 | — | 0480-tools-1.js |
| cadApi | 34431 | 12 | — | 0480-tools-1.js |
| openCAD | 34443 | 4 | — | 0480-tools-1.js |
| pickCad | 34449 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34474 | 8 | — | 0480-tools-1.js |
| cadArrived | 34482 | 26 | — | 0480-tools-1.js |
| loadAR | 34509 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34512 | 4 | — | 0480-tools-1.js |
| arApi | 34518 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34525 | 3 | — | 0480-tools-1.js |
| loadTech | 34531 | 4 | — | 0480-tools-1.js |
| jsonOf | 34535 | 1 | — | 0480-tools-1.js |
| techApi | 34536 | 23 | — | 0480-tools-1.js |
| openTech | 34559 | 3 | — | 0480-tools-1.js |
| openToolLine | 34563 | 1 | — | 0480-tools-1.js |
| itKindOf | 34568 | 17 | — | 0480-tools-1.js |
| itWork | 34585 | 4 | — | 0480-tools-1.js |
| itPreview | 34590 | 8 | — | 0480-tools-1.js |
| itCommit | 34599 | 13 | — | 0480-tools-1.js |
| updateItBand | 34615 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34631 | 3 | — | 0480-tools-1.js |
| useTool | 34634 | 11 | — | 0480-tools-1.js |
| toolRow | 34645 | 5 | — | 0480-tools-1.js |
| openTools | 34650 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34716 | 2 | — | 0480-tools-1.js |
| PV | 34719 | 23 | — | 0480-tools-1.js |
| PHYS | 34744 | 146 | — | 0480-tools-1.js |
| typedSig | 34892 | 8 | — | 0480-tools-1.js |
| sigRound | 34904 | 17 | — | 0480-tools-1.js |
| unitShow | 34922 | 1 | — | 0480-tools-1.js |
| supNum | 34923 | 1 | — | 0480-tools-1.js |
| unitDim | 34926 | 8 | — | 0480-tools-1.js |
| closedExpr | 34937 | 1 | — | 0480-tools-1.js |
| physValue | 34938 | 16 | — | 0480-tools-1.js |
| physParse | 34955 | 6 | — | 0480-tools-1.js |
| physAsk | 34974 | 1 | — | 0480-tools-1.js |
| physGate | 34976 | 21 | — | 0480-tools-1.js |
| physSolve | 34997 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35049 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35246 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35247 | 1 | — | 0480-tools-1.js |
| prRng | 35250 | 5 | — | 0480-tools-1.js |
| prGcd | 35255 | 1 | — | 0480-tools-1.js |
| prQ | 35256 | 1 | — | 0480-tools-1.js |
| prQtext | 35257 | 1 | — | 0480-tools-1.js |
| prPoly | 35260 | 9 | — | 0480-tools-1.js |
| prMake | 35270 | 75 | — | 0480-tools-1.js |
| prSteps | 35346 | 1 | — | 0480-tools-1.js |
| prAsk | 35347 | 6 | — | 0480-tools-1.js |
| prAnswer | 35354 | 8 | — | 0480-tools-1.js |
| prParts | 35363 | 7 | — | 0480-tools-1.js |
| prJudge | 35371 | 23 | — | 0480-tools-1.js |
| prHint | 35395 | 11 | — | 0480-tools-1.js |
| prRedo | 35406 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35407 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35408 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35412 | 2 | — | 0480-tools-1.js |
| prIsIT | 35414 | 1 | — | 0480-tools-1.js |
| prSub | 35415 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35416 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35417 | 76 | — | 0480-tools-1.js |
| prAskIT | 35493 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35519 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35531 | 18 | — | 0480-tools-1.js |
| prHintIT | 35550 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35578 | 32 | — | 0480-tools-1.js |
| itGoName | 35726 | 6 | — | 0490-tools-2.js |
| itGo | 35732 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35737 | 23 | — | 0490-tools-2.js |
| openITIndex | 35760 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35774 | 13 | — | 0490-tools-2.js |
| prPrint | 35787 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35797 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35907 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35991 | 1 | — | 0490-tools-2.js |
| cardOf | 36000 | 1 | — | 0490-tools-2.js |
| levelName | 36001 | 1 | — | 0490-tools-2.js |
| openLearn | 36002 | 30 | — | 0490-tools-2.js |
| cardGraph | 36033 | 37 | — | 0490-tools-2.js |
| cardExample | 36074 | 18 | — | 0490-tools-2.js |
| cardSection | 36092 | 1 | — | 0490-tools-2.js |
| symLearned | 36109 | 1 | — | 0490-tools-2.js |
| symDictInto | 36110 | 25 | — | 0490-tools-2.js |
| symExample | 36139 | 7 | — | 0490-tools-2.js |
| symSlider | 36147 | 28 | — | 0490-tools-2.js |
| openSymCard | 36176 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36203 | 33 | — | 0490-tools-2.js |
| openCard | 36237 | 34 | — | 0490-tools-2.js |
| autoArgs | 36272 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36273 | 27 | — | 0490-tools-2.js |
| keyWhere | 36304 | 8 | — | 0490-tools-2.js |
| howShown | 36312 | 1 | — | 0490-tools-2.js |
| howGo | 36313 | 1 | — | 0490-tools-2.js |
| howRow | 36314 | 9 | — | 0490-tools-2.js |
| cardForLine | 36324 | 24 | — | 0490-tools-2.js |
| cardKeys | 36349 | 1 | — | 0490-tools-2.js |
| cardHow | 36354 | 7 | — | 0490-tools-2.js |
| lsE | 36362 | 1 | — | 0490-tools-2.js |
| lsS | 36363 | 1 | — | 0490-tools-2.js |
| ownText | 36365 | 1 | — | 0490-tools-2.js |
| lessonFill | 36376 | 10 | — | 0490-tools-2.js |
| prHow | 36388 | 1 | — | 0490-tools-2.js |
| unitSheet | 36391 | 10 | — | 0490-tools-2.js |
| newestLine | 36404 | 1 | — | 0490-tools-2.js |
| openToolId | 36405 | 1 | — | 0490-tools-2.js |
| open3dTry | 36406 | 7 | — | 0490-tools-2.js |
| needLine | 36413 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36414 | 36 | — | 0490-tools-2.js |
| openAppCard | 36450 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36469 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36474 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36482 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36494 | 8 | — | 0500-lists.js |
| openLists | 36502 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36526 | 2 | — | 0510-result-actions.js |
| copyActs | 36528 | 1 | — | 0510-result-actions.js |
| valueSheet | 36529 | 6 | — | 0510-result-actions.js |
| resultSheet | 36543 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36556 | 7 | — | 0510-result-actions.js |
| keepResult | 36571 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36581 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36757 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36965 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37007 | 1 | — | 0520-settings.js |
| updateChips | 37008 | 12 | — | 0520-settings.js |
| fitBar | 37028 | 6 | — | 0520-settings.js |
| fitEntry | 37053 | 27 | — | 0520-settings.js |
| fieldInSight | 37082 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37092 | 10 | — | 0520-settings.js |
| precisionOther | 37103 | 6 | — | 0520-settings.js |
| cycle | 37109 | 7 | — | 0520-settings.js |
| quickNow | 37120 | 1 | — | 0520-settings.js |
| quickSheet | 37121 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37143 | 6 | — | 0520-settings.js |
| saveSettings | 37154 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37172 | 5 | — | 0530-about.js |
| shareApp | 37178 | 6 | — | 0530-about.js |
| sendFeedback | 37186 | 9 | — | 0530-about.js |
| openAbout | 37195 | 53 | — | 0530-about.js |
| loadLicenses | 37249 | 10 | — | 0530-about.js |
| openLicenses | 37259 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37288 | 1 | — | 0540-pro.js |
| proPrompt | 37294 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37331 | 5 | — | 0540-pro.js |
| openTerms | 37339 | 1 | — | 0540-pro.js |
| cautionLine | 37345 | 4 | — | 0540-pro.js |
| joinSentences | 37350 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37355 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37367 | 1 | — | 0540-pro.js |
| PRO_LINE | 37369 | 24 | — | 0540-pro.js |
| PRO_INFO | 37394 | 32 | — | 0540-pro.js |
| proFeatures | 37430 | 7 | — | 0540-pro.js |
| proIco | 37460 | 6 | — | 0540-pro.js |
| freeFeatures | 37467 | 6 | — | 0540-pro.js |
| openPro | 37473 | 7 | — | 0540-pro.js |
| proStrip | 37484 | 18 | — | 0540-pro.js |
| fillPro | 37502 | 78 | — | 0540-pro.js |
| buyPro | 37580 | 4 | — | 0540-pro.js |
| restorePro | 37584 | 5 | — | 0540-pro.js |
| proChanged | 37590 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37606 | 30 | — | 0550-export.js |
| plainNumber | 37641 | 4 | — | 0550-export.js |
| clearHistImport | 37653 | 4 | histImport | 0550-export.js |
| importHistory | 37657 | 6 | histImport | 0550-export.js |
| csvContext | 37678 | 6 | — | 0550-export.js |
| readContext | 37684 | 13 | — | 0550-export.js |
| mapSnapshot | 37697 | 1 | — | 0550-export.js |
| fitFormOk | 37702 | 1 | — | 0550-export.js |
| histArith | 37703 | 1 | — | 0550-export.js |
| histValueOk | 37704 | 1 | — | 0550-export.js |
| saysExact | 37707 | 1 | — | 0550-export.js |
| keptValueOk | 37708 | 1 | — | 0550-export.js |
| histDec | 37716 | 1 | — | 0550-export.js |
| histKindCell | 37724 | 1 | — | 0550-export.js |
| histValueCell | 37732 | 1 | — | 0550-export.js |
| histSolFits | 37735 | 9 | — | 0550-export.js |
| histValueFits | 37747 | 21 | — | 0550-export.js |
| histToolFromFile | 37772 | 15 | — | 0550-export.js |
| exprForm | 37791 | 1 | — | 0550-export.js |
| histKeyExpr | 37792 | 1 | — | 0550-export.js |
| histFromComma | 37794 | 7 | — | 0550-export.js |
| histFromFile | 37805 | 6 | — | 0550-export.js |
| histExprFromFile | 37814 | 4 | — | 0550-export.js |
| histMinute | 37820 | 1 | — | 0550-export.js |
| histFileSame | 37833 | 23 | — | 0550-export.js |
| histAnswerKey | 37859 | 6 | — | 0550-export.js |
| histSameLine | 37868 | 2 | — | 0550-export.js |
| renumberRead | 37874 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37889 | 6 | — | 0550-export.js |
| parseHistoryFile | 37896 | 98 | — | 0550-export.js |
| histCsvKey | 38019 | 1 | — | 0550-export.js |
| readHistoryFile | 38028 | 85 | histPinned | 0550-export.js |
| historyFileText | 38117 | 1 | — | 0550-export.js |
| exportHistory | 38120 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38144 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38149 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38157 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38167 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38173 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38182 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38200 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38230 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38253 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38265 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38276 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38314 | 7 | — | 0570-back-pause.js |
| resetKeys | 38325 | 5 | — | 0570-back-pause.js |
| resetSheet | 38330 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38355 | 12 | — | 0570-back-pause.js |
| undoReady | 38369 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38373 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38375 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38378 | 7 | — | 0570-back-pause.js |
| resetAll | 38385 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38415 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38424 | 23 | — | 0570-back-pause.js |
| defsOf | 38447 | 1 | — | 0570-back-pause.js |
| namesGone | 38449 | 10 | — | 0570-back-pause.js |
| putBackLater | 38462 | 7 | — | 0570-back-pause.js |
| lostSheet | 38471 | 10 | — | 0570-back-pause.js |
| resetUndo | 38481 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38542 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38551 | 4 | — | 0570-back-pause.js |
| plainObj | 38555 | 1 | — | 0570-back-pause.js |
| keptInner | 38557 | 1 | — | 0570-back-pause.js |
| nameOk | 38559 | 1 | — | 0570-back-pause.js |
| textOk | 38560 | 1 | — | 0570-back-pause.js |
| defVarOk | 38561 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38562 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38565 | 2 | — | 0570-back-pause.js |
| backupValue | 38568 | 57 | — | 0570-back-pause.js |
| backupCheck | 38628 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38677 | 4 | — | 0570-back-pause.js |
| utf8Size | 38702 | 10 | — | 0570-back-pause.js |
| megabytes | 38712 | 1 | — | 0570-back-pause.js |
| groupedInt | 38713 | 1 | — | 0570-back-pause.js |
| backupOver | 38715 | 35 | — | 0570-back-pause.js |
| backupData | 38751 | 24 | — | 0570-back-pause.js |
| backupExport | 38775 | 31 | — | 0570-back-pause.js |
| backupSaved | 38807 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38821 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38839 | 13 | — | 0570-back-pause.js |
| backupArrived | 38853 | 7 | — | 0570-back-pause.js |
| backupSheet | 38861 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38891 | 1 | — | 0570-back-pause.js |
| defineEach | 38893 | 13 | — | 0570-back-pause.js |
| backupApply | 38906 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38957 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38958 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38991 | 3 | — | 0580-boot.js |
| activeSkin | 38994 | 1 | — | 0580-boot.js |
| skinFace | 38996 | 6 | — | 0580-boot.js |
| openSettingAt | 39003 | 8 | — | 0580-boot.js |
| openThemes | 39012 | 5 | — | 0580-boot.js |
| closeSkinTip | 39022 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39023 | 21 | skinTip | 0580-boot.js |
| tellBars | 39047 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39057 | 7 | — | 0580-boot.js |
| addKeyHint | 39065 | 4 | — | 0580-boot.js |
| syncKeyHints | 39069 | 6 | — | 0580-boot.js |
| fitKeyHints | 39077 | 13 | — | 0580-boot.js |
| applyTheme | 39091 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39122 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39147 | 19 | — | 0580-boot.js |
| chooseLanguage | 39169 | 5 | — | 0580-boot.js |
| langAutoLabel | 39175 | 5 | — | 0580-boot.js |
| langAutoNote | 39180 | 1 | — | 0580-boot.js |
| setLanguage | 39181 | 25 | — | 0580-boot.js |
| laterScript | 39234 | 21 | — | 0580-boot.js |
| holdTaps | 39256 | 8 | — | 0580-boot.js |
| boot | 39264 | 33 | — | 0580-boot.js |
| startupMark | 39302 | 8 | — | 0580-boot.js |
| startEngine | 39317 | 44 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39361 | 7 | — | 0580-boot.js |
