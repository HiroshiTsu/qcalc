# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,382、ページの関数の一番上の関数 1,807、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24792 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32970 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31988 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26212 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5772 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33887 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24536 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27667 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29791 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14861 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36745 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18244 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26882 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23621 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9746 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20927 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35037 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22614 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21699 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18467 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12264 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23413 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31581 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28096 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19031 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34732 | 146 | tools | 0480-tools-1.js |
| revShells | 17723 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17987 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5068 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15565 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12434 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1896 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2891 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1717 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11488 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1903 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2396 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28277 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8861 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2858 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28390 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31860 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1900 | 57 | 2 | keepLine, releaseKept |
| histSel | 1877 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1905 | 8 | 2 | liveCell, liveCellOff |
| page | 2187 | 8 | 2 | setPage, settingsChanged |
| sugData | 13603 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1879 | 5 | 2 | memAdd, memOp |
| backupTip | 38944 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1877 | 4 | 2 | closeNews, showNews |
| fromBand | 1906 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5694 | 4 | 2 | commit, commitWork |
| stopping | 5694 | 4 | 2 | commit, commitWork |
| ansLater | 573 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39009 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 351 | 2 | 2 | hideToast, toast |
| histQuery | 1877 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1905 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1976 | 2 | 2 | autoFold, foldKeys |
| refitT | 871 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 956 | 1 | 2 | openSettings, saveSettings |
| livePending | 1904 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3613 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5694 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12923 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13603 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37638 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38252 | 1 | 2 | fileSaved, saveText |
| S | 921 | 81 | 1 | openSettings |
| NF | 988 | 46 | 1 | applyNumFmt |
| commaMode | 988 | 30 | 1 | applyNumFmt |
| engineReady | 3613 | 11 | 1 | startEngine |
| ansNos | 1735 | 10 | 1 | setAnsNos |
| PRO | 1275 | 6 | 1 | proChanged |
| dualKeys | 2396 | 6 | 1 | applyDualKeys |
| keysFolded | 2440 | 6 | 1 | foldKeys |
| rpnKeys | 2351 | 5 | 1 | buildKeypad |
| histTouching | 1919 | 4 | 1 | histTouchEnd |
| digitsSeen | 29207 | 4 | 1 | digitsMark |
| histReveal | 1909 | 3 | 1 | revealHistLine |
| pinch | 2036 | 3 | 1 | bindPinch |
| engineName | 37150 | 3 | 1 | startEngine |
| ansFromPage | 583 | 2 | 1 | setAnsFromPage |
| liveRes | 1904 | 2 | 1 | showPreview |
| progEl | 2568 | 2 | 1 | progBand |
| rpnEl | 2768 | 2 | 1 | rpnPaint |
| previewTimer | 3613 | 2 | 1 | exprChanged |
| busyTimer | 5694 | 2 | 1 | commitWork |
| flashTimer | 6065 | 2 | 1 | flashRecorded |
| iRad | 15976 | 2 | 1 | computeCurveSolid |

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
| givenExpr | 3578 | 25 | — | 0090-elements-2.js |
| normalizeField | 3603 | 7 | — | 0090-elements-2.js |
| noteField | 3620 | 9 | — | 0090-elements-2.js |
| stepField | 3629 | 13 | — | 0090-elements-2.js |
| syncTyping | 3644 | 1 | — | 0090-elements-2.js |
| exprChanged | 3645 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3666 | 1 | — | 0090-elements-2.js |
| asRead | 3667 | 1 | — | 0090-elements-2.js |
| treeProblem | 3669 | 23 | — | 0090-elements-2.js |
| isOpen | 3693 | 1 | — | 0090-elements-2.js |
| updateMathView | 3697 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3730 | 9 | — | 0090-elements-2.js |
| mathMarks | 3742 | 9 | — | 0090-elements-2.js |
| naturalSource | 3757 | 8 | — | 0090-elements-2.js |
| revealAt | 3765 | 10 | — | 0090-elements-2.js |
| revealIn | 3776 | 5 | — | 0090-elements-2.js |
| inputNotes | 3827 | 72 | — | 0090-elements-2.js |
| withNotes | 3901 | 10 | — | 0090-elements-2.js |
| previewFor | 3913 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3938 | 9 | — | 0090-elements-2.js |
| previewRefs | 3950 | 9 | — | 0090-elements-2.js |
| stopPreview | 3961 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3962 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4001 | 17 | — | 0090-elements-2.js |
| resultOf | 4020 | 1 | — | 0090-elements-2.js |
| shownText | 4021 | 6 | — | 0090-elements-2.js |
| displayResult | 4027 | 7 | — | 0090-elements-2.js |
| typedAgain | 4038 | 5 | — | 0090-elements-2.js |
| copyResultText | 4043 | 5 | — | 0090-elements-2.js |
| latexOf | 4051 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4085 | 20 | — | 0090-elements-2.js |
| ungroupText | 4107 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4113 | 4 | — | 0090-elements-2.js |
| resultText | 4117 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4128 | 40 | — | 0090-elements-2.js |
| supText | 4181 | 1 | — | 0090-elements-2.js |
| topApprox | 4183 | 13 | — | 0090-elements-2.js |
| answerWords | 4199 | 6 | — | 0090-elements-2.js |
| resultLines | 4206 | 7 | — | 0090-elements-2.js |
| hasUnits | 4214 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4222 | 7 | — | 0090-elements-2.js |
| numberNodes | 4232 | 41 | — | 0090-elements-2.js |
| plainInto | 4274 | 14 | — | 0090-elements-2.js |
| groupText | 4294 | 14 | — | 0090-elements-2.js |
| mathWords | 4312 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4376 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4407 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4444 | 7 | — | 0090-elements-2.js |
| showResult | 4451 | 20 | — | 0090-elements-2.js |
| showReply | 4471 | 1 | — | 0090-elements-2.js |
| fitLines | 4474 | 34 | — | 0090-elements-2.js |
| isMathWord | 4511 | 1 | — | 0090-elements-2.js |
| mathResult | 4514 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4725 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4726 | 6 | — | 0090-elements-2.js |
| argName | 4812 | 8 | — | 0090-elements-2.js |
| argNames | 4820 | 1 | — | 0090-elements-2.js |
| kindText | 4821 | 7 | — | 0090-elements-2.js |
| localMessage | 4830 | 16 | — | 0090-elements-2.js |
| sayable | 4854 | 1 | — | 0090-elements-2.js |
| POLE | 4855 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4856 | 1 | — | 0090-elements-2.js |
| typedCall | 4858 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4862 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4873 | 1 | — | 0100-giac-1.js |
| casKind | 4877 | 4 | — | 0100-giac-1.js |
| lateReply | 4881 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4883 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4896 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4897 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4907 | 7 | — | 0100-giac-1.js |
| casHint | 4915 | 13 | — | 0100-giac-1.js |
| casLoad | 4931 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4935 | 9 | — | 0100-giac-1.js |
| casFailText | 4946 | 1 | — | 0100-giac-1.js |
| casPlain | 4953 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4954 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4959 | 6 | — | 0100-giac-1.js |
| casChecks | 4968 | 1 | — | 0100-giac-1.js |
| casSame | 4969 | 1 | — | 0100-giac-1.js |
| casClose | 4969 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4970 | 1 | — | 0100-giac-1.js |
| casCheck | 4970 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4977 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5007 | 21 | — | 0100-giac-1.js |
| casAngled | 5033 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5039 | 16 | — | 0100-giac-1.js |
| casSigned | 5058 | 9 | — | 0100-giac-1.js |
| casTry | 5068 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5216 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5239 | 65 | — | 0100-giac-1.js |
| whyNone | 5305 | 6 | — | 0100-giac-1.js |
| topArgs | 5312 | 10 | — | 0100-giac-1.js |
| orderNote | 5324 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5327 | 1 | — | 0100-giac-1.js |
| engineForm | 5328 | 1 | — | 0100-giac-1.js |
| exactAgain | 5339 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5350 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5388 | 15 | — | 0100-giac-1.js |
| quantityName | 5403 | 1 | — | 0100-giac-1.js |
| dimText | 5405 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5417 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5427 | 11 | — | 0100-giac-1.js |
| targetOf | 5439 | 19 | — | 0100-giac-1.js |
| dimSum | 5459 | 1 | — | 0100-giac-1.js |
| powersOf | 5460 | 1 | — | 0100-giac-1.js |
| sourceOf | 5462 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5481 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5482 | 1 | — | 0100-giac-1.js |
| otherKind | 5483 | 1 | — | 0100-giac-1.js |
| nearKind | 5486 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5544 | 25 | — | 0100-giac-1.js |
| showPreview | 5577 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5589 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5590 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5591 | 39 | — | 0100-giac-1.js |
| inchHint | 5633 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5647 | 1 | — | 0100-giac-1.js |
| symbolNote | 5650 | 21 | — | 0100-giac-1.js |
| inNote | 5672 | 4 | — | 0100-giac-1.js |
| inchNote | 5676 | 10 | — | 0100-giac-1.js |
| cutMessage | 5687 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5709 | 1 | — | 0100-giac-1.js |
| fieldStep | 5710 | 1 | — | 0100-giac-1.js |
| later | 5711 | 1 | — | 0100-giac-1.js |
| waits | 5712 | 1 | — | 0100-giac-1.js |
| commit | 5733 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5752 | 5 | — | 0100-giac-1.js |
| unanswered | 5759 | 7 | — | 0100-giac-1.js |
| exactCame | 5769 | 3 | — | 0100-giac-1.js |
| commitWork | 5772 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6057 | 1 | — | 0100-giac-1.js |
| keptStale | 6058 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6062 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6066 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6076 | 12 | — | 0100-giac-1.js |
| keepLine | 6088 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6129 | 20 | — | 0100-giac-1.js |
| releaseKept | 6151 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6183 | 1 | — | 0100-giac-1.js |
| keptCut | 6190 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6241 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6266 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6299 | 16 | — | 0100-giac-1.js |
| definitionKept | 6317 | 23 | — | 0100-giac-1.js |
| definitionMade | 6340 | 11 | — | 0100-giac-1.js |
| setInput | 6351 | 12 | — | 0100-giac-1.js |
| hasAns | 6369 | 1 | — | 0110-giac-2.js |
| ansResolved | 6370 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6391 | 7 | — | 0110-giac-2.js |
| announce | 6423 | 7 | — | 0110-giac-2.js |
| formBoxes | 6456 | 1 | — | 0110-giac-2.js |
| cfRow | 6458 | 1 | — | 0110-giac-2.js |
| cfCol | 6459 | 1 | — | 0110-giac-2.js |
| cfOp | 6460 | 1 | — | 0110-giac-2.js |
| cfBig | 6461 | 1 | — | 0110-giac-2.js |
| cfT | 6462 | 1 | — | 0110-giac-2.js |
| cfLbl | 6463 | 1 | — | 0110-giac-2.js |
| textWidth | 6563 | 1 | — | 0110-giac-2.js |
| cfTeX | 6565 | 1 | — | 0110-giac-2.js |
| renderTeX | 6566 | 4 | — | 0110-giac-2.js |
| scanBox | 6574 | 11 | — | 0110-giac-2.js |
| boxText | 6586 | 5 | — | 0110-giac-2.js |
| asUnknown | 6594 | 5 | — | 0110-giac-2.js |
| formUnknown | 6602 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6604 | 9 | — | 0110-giac-2.js |
| formVar | 6614 | 5 | — | 0110-giac-2.js |
| formValue | 6619 | 10 | — | 0110-giac-2.js |
| eqNames | 6630 | 4 | — | 0110-giac-2.js |
| countEq | 6634 | 1 | — | 0110-giac-2.js |
| formProblems | 6636 | 36 | — | 0110-giac-2.js |
| formMissing | 6673 | 9 | — | 0110-giac-2.js |
| openForm | 6683 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6806 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6868 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6892 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6942 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6946 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6981 | 7 | — | 0110-giac-2.js |
| showCellPos | 6988 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6993 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7022 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7032 | 1 | — | 0110-giac-2.js |
| buildEquations | 7033 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7067 | 2 | — | 0110-giac-2.js |
| removeEquation | 7069 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7080 | 6 | — | 0110-giac-2.js |
| eqSide | 7087 | 5 | — | 0110-giac-2.js |
| solveExpr | 7092 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7106 | 4 | — | 0110-giac-2.js |
| closeForm | 7110 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7122 | 4 | — | 0110-giac-2.js |
| focusBox | 7129 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7138 | 11 | — | 0110-giac-2.js |
| formEnter | 7152 | 17 | — | 0110-giac-2.js |
| formChanged | 7169 | 68 | — | 0110-giac-2.js |
| revealResult | 7241 | 14 | — | 0110-giac-2.js |
| formInsert | 7256 | 17 | — | 0110-giac-2.js |
| formCalculate | 7273 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7306 | 8 | — | 0110-giac-2.js |
| formRestore | 7314 | 8 | — | 0110-giac-2.js |
| formRemember | 7323 | 19 | — | 0110-giac-2.js |
| keepDraft | 7345 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7350 | 5 | — | 0110-giac-2.js |
| formStep | 7356 | 14 | — | 0110-giac-2.js |
| formClear | 7370 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7381 | 23 | — | 0110-giac-2.js |
| matrixCells | 7405 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7415 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7428 | 8 | — | 0110-giac-2.js |
| tableIn | 7445 | 18 | — | 0110-giac-2.js |
| splitRow | 7463 | 1 | — | 0110-giac-2.js |
| pasteValue | 7479 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7487 | 10 | — | 0110-giac-2.js |
| pastedValues | 7498 | 7 | — | 0110-giac-2.js |
| pastedCells | 7506 | 8 | — | 0110-giac-2.js |
| pasteText | 7516 | 6 | — | 0110-giac-2.js |
| clipApi | 7525 | 1 | — | 0110-giac-2.js |
| clipShow | 7528 | 4 | — | 0110-giac-2.js |
| clipLook | 7532 | 8 | — | 0110-giac-2.js |
| clipPaste | 7540 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7553 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7622 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7631 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7660 | 27 | — | 0110-giac-2.js |
| parseBlock | 7688 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7702 | 21 | — | 0110-giac-2.js |
| formPaste | 7723 | 28 | — | 0110-giac-2.js |
| splitTop | 7753 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7764 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7807 | 9 | — | 0110-giac-2.js |
| hasX | 7822 | 1 | — | 0110-giac-2.js |
| r6 | 7823 | 1 | — | 0110-giac-2.js |
| eqVars | 7824 | 4 | — | 0110-giac-2.js |
| formGraphable | 7828 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7848 | 12 | — | 0110-giac-2.js |
| around | 7860 | 1 | — | 0110-giac-2.js |
| pairText | 7862 | 1 | — | 0110-giac-2.js |
| formGraph | 7863 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7947 | 11 | — | 0120-giac-3.js |
| plotSystem | 7959 | 15 | — | 0120-giac-3.js |
| matrixRows | 7985 | 15 | — | 0120-giac-3.js |
| graphRoute | 8000 | 39 | — | 0120-giac-3.js |
| graphOf | 8039 | 23 | — | 0120-giac-3.js |
| graphLabel | 8063 | 2 | — | 0120-giac-3.js |
| plottable | 8070 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8079 | 1 | — | 0120-giac-3.js |
| beforeClose | 8081 | 4 | — | 0120-giac-3.js |
| selectBox | 8087 | 17 | — | 0120-giac-3.js |
| firstPart | 8106 | 1 | — | 0120-giac-3.js |
| referenceParts | 8120 | 1 | — | 0120-giac-3.js |
| referenceText | 8121 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8122 | 1 | — | 0120-giac-3.js |
| lineRefs | 8124 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8125 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8152 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8174 | 1 | — | 0120-giac-3.js |
| asValue | 8177 | 1 | — | 0120-giac-3.js |
| refsPut | 8179 | 23 | — | 0120-giac-3.js |
| putAns | 8208 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8219 | 1 | — | 0120-giac-3.js |
| isOwnName | 8230 | 1 | — | 0120-giac-3.js |
| ansApart | 8231 | 1 | — | 0120-giac-3.js |
| ansFixed | 8232 | 12 | — | 0120-giac-3.js |
| ansNot | 8244 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8258 | 1 | — | 0120-giac-3.js |
| hasConstant | 8291 | 4 | — | 0120-giac-3.js |
| rowValue | 8296 | 9 | — | 0120-giac-3.js |
| insertText | 8309 | 1 | — | 0120-giac-3.js |
| wrapValue | 8310 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8313 | 7 | — | 0120-giac-3.js |
| roundHowText | 8321 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8327 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8333 | 1 | — | 0120-giac-3.js |
| sureZeros | 8338 | 5 | — | 0120-giac-3.js |
| farFrom | 8344 | 8 | — | 0120-giac-3.js |
| halfUlp | 8353 | 1 | — | 0120-giac-3.js |
| keptValue | 8361 | 11 | — | 0120-giac-3.js |
| applyUnc | 8374 | 1 | — | 0120-giac-3.js |
| settlePM | 8379 | 1 | — | 0120-giac-3.js |
| settleUnc | 8384 | 24 | — | 0120-giac-3.js |
| pmRight | 8425 | 1 | — | 0120-giac-3.js |
| lossKind | 8426 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8441 | 1 | — | 0120-giac-3.js |
| lossFound | 8445 | 18 | — | 0120-giac-3.js |
| settleLoss | 8465 | 35 | — | 0120-giac-3.js |
| lossPreview | 8502 | 6 | — | 0120-giac-3.js |
| decParts | 8510 | 1 | — | 0120-giac-3.js |
| sigDigits | 8512 | 1 | — | 0120-giac-3.js |
| roundSig | 8514 | 1 | — | 0120-giac-3.js |
| decAgree | 8516 | 1 | — | 0120-giac-3.js |
| curPrecision | 8518 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8522 | 1 | — | 0120-giac-3.js |
| ansBack | 8538 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8556 | 1 | — | 0120-giac-3.js |
| bigGet | 8562 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8565 | 1 | — | 0120-giac-3.js |
| bigTried | 8566 | 1 | — | 0120-giac-3.js |
| hpGet | 8567 | 1 | — | 0120-giac-3.js |
| selUnc | 8571 | 5 | — | 0120-giac-3.js |
| lineUsable | 8577 | 1 | — | 0120-giac-3.js |
| refApprox | 8579 | 7 | — | 0120-giac-3.js |
| refineRefs | 8590 | 36 | — | 0120-giac-3.js |
| askExact | 8636 | 8 | — | 0120-giac-3.js |
| askValue | 8644 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8660 | 23 | — | 0120-giac-3.js |
| knowSure | 8685 | 26 | — | 0120-giac-3.js |
| sureRefs | 8712 | 6 | — | 0120-giac-3.js |
| lineAgain | 8723 | 1 | — | 0120-giac-3.js |
| ungrouped | 8724 | 1 | — | 0120-giac-3.js |
| bigExact | 8725 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8766 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8778 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8784 | 4 | — | 0120-giac-3.js |
| insertResult | 8789 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8828 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8837 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8839 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8845 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8846 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8854 | 1 | — | 0120-giac-3.js |
| renderHistory | 8862 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8901 | 4 | — | 0120-giac-3.js |
| drawOlder | 8905 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8920 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8924 | 12 | — | 0120-giac-3.js |
| historyItem | 8937 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9000 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9026 | 16 | — | 0120-giac-3.js |
| oneItems | 9049 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9050 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9051 | 11 | — | 0120-giac-3.js |
| oneLines | 9062 | 14 | — | 0120-giac-3.js |
| edgeFade | 9078 | 6 | — | 0120-giac-3.js |
| fadeSel | 9088 | 1 | — | 0120-giac-3.js |
| fadesIn | 9089 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9102 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9114 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9145 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9197 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9198 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9206 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9241 | 1 | — | 0120-giac-3.js |
| historyMenu | 9242 | 93 | — | 0120-giac-3.js |
| functionOfX | 9338 | 8 | — | 0120-giac-3.js |
| outerParens | 9347 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9366 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9425 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9435 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9445 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9458 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9463 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9475 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9477 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9490 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9493 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9513 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9519 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9520 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9527 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9557 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9558 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9562 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9580 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9698 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9746 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9937 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9999 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10034 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10055 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11169 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11183 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11186 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11192 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11193 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11210 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11214 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11215 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11227 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11237 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11299 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11339 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11472 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11514 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11521 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11522 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11534 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11535 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11536 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11537 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11543 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11569 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11583 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11590 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11606 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11675 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11717 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11726 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11735 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11744 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11754 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11770 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11778 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11784 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11800 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11805 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11817 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11818 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11820 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11823 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11829 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11842 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11843 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11845 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11852 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11873 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11884 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11889 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11910 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11920 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11930 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11937 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11945 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11946 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11995 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11999 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12009 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12058 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12076 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12077 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12078 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12079 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12082 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12087 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12094 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12097 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12110 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12112 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12123 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12131 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12159 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12161 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12175 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12191 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12225 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12239 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12246 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12247 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12259 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12264 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12426 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12436 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12454 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12463 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12484 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12490 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12511 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12517 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12527 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12542 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12574 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12579 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12618 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12648 | 4 | — | 0150-a-line-of-the.js |
| layers | 12652 | 17 | — | 0150-a-line-of-the.js |
| panel | 12671 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12716 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12791 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12799 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12816 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12867 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12897 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12924 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12929 | 14 | — | 0160-examples.js |
| runStarter | 12943 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12953 | 1 | — | 0160-examples.js |
| useExample | 13095 | 4 | — | 0160-examples.js |
| openExamples | 13099 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13135 | 8 | — | 0170-catalogs.js |
| readCatalog | 13150 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13216 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13224 | 7 | — | 0170-catalogs.js |
| catName | 13272 | 1 | — | 0170-catalogs.js |
| openCatalog | 13442 | 68 | — | 0170-catalogs.js |
| localName | 13515 | 8 | — | 0170-catalogs.js |
| catalogRow | 13523 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13563 | 6 | — | 0170-catalogs.js |
| argSep | 13571 | 1 | — | 0170-catalogs.js |
| syntaxText | 13572 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13583 | 4 | — | 0170-catalogs.js |
| useItem | 13587 | 5 | — | 0170-catalogs.js |
| unitText | 13630 | 5 | — | 0170-catalogs.js |
| loadSugData | 13635 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13642 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13670 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13686 | 15 | — | 0170-catalogs.js |
| unitsIn | 13703 | 14 | — | 0170-catalogs.js |
| unitNote | 13717 | 1 | — | 0170-catalogs.js |
| conversionChips | 13755 | 13 | — | 0170-catalogs.js |
| nameChips | 13770 | 40 | — | 0170-catalogs.js |
| unitCategory | 13811 | 4 | — | 0170-catalogs.js |
| showSuggest | 13815 | 11 | — | 0170-catalogs.js |
| applySuggest | 13827 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13854 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13896 | 62 | — | 0170-catalogs.js |
| argContext | 13964 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13982 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14019 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14051 | 1 | — | 0180-plot.js |
| topParts | 14053 | 12 | — | 0180-plot.js |
| topEquals | 14066 | 9 | — | 0180-plot.js |
| polarText | 14076 | 1 | — | 0180-plot.js |
| lineItems | 14078 | 28 | — | 0180-plot.js |
| equal2dKey | 14110 | 1 | — | 0180-plot.js |
| equal2dFor | 14111 | 9 | — | 0180-plot.js |
| plotItems | 14120 | 7 | — | 0180-plot.js |
| itemDefines | 14130 | 1 | — | 0180-plot.js |
| boxKind | 14145 | 1 | — | 0180-plot.js |
| tRange | 14147 | 1 | — | 0180-plot.js |
| sampleCurve | 14149 | 28 | — | 0180-plot.js |
| marchCells | 14179 | 48 | — | 0180-plot.js |
| gridAxis | 14227 | 1 | — | 0180-plot.js |
| computeImplicit | 14229 | 50 | — | 0180-plot.js |
| implicitWindow | 14280 | 8 | — | 0180-plot.js |
| shownExpr | 14291 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14303 | 1 | — | 0190-sliders.js |
| fkLetters | 14306 | 4 | — | 0190-sliders.js |
| sliderLetters | 14310 | 10 | — | 0190-sliders.js |
| withSliders | 14321 | 4 | — | 0190-sliders.js |
| sliderOf | 14328 | 9 | — | 0190-sliders.js |
| sliderSet | 14337 | 5 | — | 0190-sliders.js |
| sliderValues | 14342 | 5 | — | 0190-sliders.js |
| sliderShown | 14347 | 1 | — | 0190-sliders.js |
| sliderBox | 14350 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14478 | 22 | — | 0190-sliders.js |
| sliderGif | 14502 | 39 | — | 0190-sliders.js |
| frameWithBand | 14542 | 12 | — | 0190-sliders.js |
| closedCurve | 14556 | 6 | — | 0190-sliders.js |
| selfCrossings | 14568 | 35 | — | 0190-sliders.js |
| crossesItself | 14603 | 40 | — | 0190-sliders.js |
| polarCover | 14652 | 42 | — | 0190-sliders.js |
| overlapShare | 14694 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14734 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14765 | 1 | — | 0190-sliders.js |
| curveValue | 14766 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14787 | 23 | — | 0190-sliders.js |
| computeCurves | 14810 | 12 | — | 0190-sliders.js |
| curvesBox | 14823 | 8 | — | 0190-sliders.js |
| drawCurves | 14831 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14851 | 10 | — | 0190-sliders.js |
| openPlot | 14861 | 213 | — | 0190-sliders.js |
| openPlotWith | 15082 | 30 | — | 0190-sliders.js |
| askEngine | 15117 | 4 | — | 0190-sliders.js |
| askNumber | 15126 | 4 | — | 0190-sliders.js |
| askText | 15132 | 1 | — | 0190-sliders.js |
| withoutC | 15136 | 8 | — | 0190-sliders.js |
| applyPending | 15145 | 45 | — | 0190-sliders.js |
| compute | 15190 | 98 | — | 0190-sliders.js |
| autoView | 15288 | 50 | — | 0190-sliders.js |
| ctlRoom | 15339 | 4 | — | 0190-sliders.js |
| withoutRoom | 15344 | 5 | — | 0190-sliders.js |
| gifRoom | 15350 | 5 | — | 0190-sliders.js |
| niceStep | 15355 | 6 | — | 0190-sliders.js |
| fmt | 15362 | 7 | — | 0190-sliders.js |
| gridValues | 15371 | 8 | — | 0190-sliders.js |
| viewOk | 15380 | 4 | — | 0190-sliders.js |
| draw | 15384 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15495 | 27 | — | 0190-sliders.js |
| shortValue | 15524 | 10 | — | 0190-sliders.js |
| zoom | 15534 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15565 | 134 | — | 0190-sliders.js |
| showPoint | 15699 | 22 | — | 0190-sliders.js |
| setItems | 15722 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15754 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15802 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15803 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15808 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15824 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15828 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15829 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15844 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15873 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15887 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15912 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15974 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15979 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15980 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15982 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15986 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 15998 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16012 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16018 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16027 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16053 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16071 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16095 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16107 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16116 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16119 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16121 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16129 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16149 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16172 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16180 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16182 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16196 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16222 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16224 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16230 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16245 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16253 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16255 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16275 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16298 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16304 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16311 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16333 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16364 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16370 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16380 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16412 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16432 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16434 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16444 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16462 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16470 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16477 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16494 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16506 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16519 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16521 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16526 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16532 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16533 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16535 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16536 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16543 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16553 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16561 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16613 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16634 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16639 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16647 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16662 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16694 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16763 | 65 | — | 0230-area.js |
| syncAreaBox | 16829 | 8 | — | 0230-area.js |
| setAreaOpen | 16839 | 11 | — | 0230-area.js |
| revToggled | 16852 | 11 | — | 0230-area.js |
| revFailed | 16871 | 6 | — | 0230-area.js |
| revLit | 16877 | 1 | — | 0230-area.js |
| revTo3d | 16878 | 25 | — | 0230-area.js |
| revHint | 16905 | 13 | — | 0230-area.js |
| revReady | 16920 | 7 | — | 0230-area.js |
| buildShapes | 16931 | 27 | — | 0230-area.js |
| buildShapes2d | 16958 | 1 | — | 0230-area.js |
| drawShape2d | 16961 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16973 | 23 | — | 0230-area.js |
| areaG | 16996 | 1 | — | 0230-area.js |
| areaTyped | 17000 | 1 | — | 0230-area.js |
| areaPairChanged | 17001 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17073 | 16 | — | 0230-area.js |
| findCrossings | 17093 | 44 | — | 0230-area.js |
| crossingsOver | 17140 | 12 | — | 0230-area.js |
| short | 17153 | 1 | — | 0230-area.js |
| splitRoots | 17155 | 8 | — | 0230-area.js |
| computeArea | 17166 | 12 | — | 0230-area.js |
| areaNotDrawn | 17179 | 10 | — | 0230-area.js |
| areaKey | 17190 | 4 | — | 0230-area.js |
| showAreaMode | 17194 | 7 | — | 0230-area.js |
| setAreaMode | 17201 | 11 | — | 0230-area.js |
| revealArea | 17213 | 9 | — | 0230-area.js |
| computeAreaOnly | 17223 | 95 | — | 0230-area.js |
| seriesY | 17320 | 11 | — | 0230-area.js |
| drawArea | 17331 | 88 | — | 0230-area.js |
| fmtK | 17420 | 5 | — | 0230-area.js |
| revState | 17426 | 4 | — | 0230-area.js |
| revUndoable | 17430 | 12 | — | 0230-area.js |
| revRestore | 17442 | 7 | — | 0230-area.js |
| revOpen | 17450 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17469 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17470 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17472 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17477 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17489 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17492 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17505 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17520 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17569 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17576 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17583 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17594 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17617 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17638 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17652 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17662 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17666 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17721 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17723 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17869 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17896 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17987 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18133 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18165 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18178 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18194 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18195 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18197 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18209 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18222 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18229 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18233 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18244 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18450 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18467 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18633 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18651 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18654 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18678 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18698 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18705 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18730 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18743 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18809 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18922 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18957 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18970 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19000 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19022 | 1 | — | 0260-volume.js |
| shapeTo3d | 19024 | 7 | — | 0260-volume.js |
| buildVolume3d | 19031 | 146 | — | 0260-volume.js |
| volumeAuto | 19179 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19191 | 7 | — | 0260-volume.js |
| drawSphere | 19200 | 26 | — | 0260-volume.js |
| clearVolume | 19227 | 8 | — | 0260-volume.js |
| setVolumeShade | 19237 | 15 | — | 0260-volume.js |
| solidNow | 19260 | 7 | — | 0260-volume.js |
| showSolidValues | 19267 | 17 | — | 0260-volume.js |
| solidRefresh | 19285 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19290 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19297 | 30 | — | 0260-volume.js |
| volumeSetup | 19328 | 10 | — | 0260-volume.js |
| realRegion | 19348 | 10 | — | 0260-volume.js |
| findRealRegion | 19358 | 58 | — | 0260-volume.js |
| signChanges | 19417 | 9 | — | 0260-volume.js |
| polar | 19426 | 1 | — | 0260-volume.js |
| regionExpr | 19429 | 6 | — | 0260-volume.js |
| regionNumeric | 19437 | 10 | — | 0260-volume.js |
| regionDigits | 19448 | 1 | — | 0260-volume.js |
| regionExact | 19454 | 1 | — | 0260-volume.js |
| regionIntegral | 19457 | 8 | — | 0260-volume.js |
| aboutValue | 19466 | 1 | — | 0260-volume.js |
| computeVolume | 19469 | 32 | — | 0260-volume.js |
| encOffer | 19504 | 9 | — | 0260-volume.js |
| computeSurface | 19515 | 71 | — | 0260-volume.js |
| encD | 19609 | 1 | — | 0260-volume.js |
| encGrid | 19611 | 5 | — | 0260-volume.js |
| encParts | 19617 | 22 | — | 0260-volume.js |
| encEdge | 19641 | 14 | — | 0260-volume.js |
| nearSimples | 19656 | 12 | — | 0260-volume.js |
| nearSimple | 19668 | 1 | — | 0260-volume.js |
| shiftSq | 19670 | 1 | — | 0260-volume.js |
| encValues | 19672 | 1 | — | 0260-volume.js |
| encRound | 19674 | 39 | — | 0260-volume.js |
| encRect | 19715 | 33 | — | 0260-volume.js |
| encSum | 19750 | 28 | — | 0260-volume.js |
| encNumeric | 19780 | 6 | — | 0260-volume.js |
| encText | 19787 | 12 | — | 0260-volume.js |
| encExpr | 19801 | 13 | — | 0260-volume.js |
| encIntegral | 19816 | 20 | — | 0260-volume.js |
| encRegion | 19839 | 34 | — | 0260-volume.js |
| computeEnclosed | 19874 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19964 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19965 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19978 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19990 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20011 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20013 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20113 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20186 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20203 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20203 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20205 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20213 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20228 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20236 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20242 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20277 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20287 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20299 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20383 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20389 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20398 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20477 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20479 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20488 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20513 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20544 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20610 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20630 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20643 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20654 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20655 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20661 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20719 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20720 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20720 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20721 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20722 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20723 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20724 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20761 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20775 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20776 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20782 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20806 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20815 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20850 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20857 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20860 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20867 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20885 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20892 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20920 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20926 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20927 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21117 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21130 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21180 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21188 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21204 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21238 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21256 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21257 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21264 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21270 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21282 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21287 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21302 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21321 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21342 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21392 | 10 | — | 0290-3d-plot-1.js |
| labText | 21403 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21406 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21407 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21418 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21433 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21438 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21457 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21472 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21501 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21503 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21505 | 1 | — | 0290-3d-plot-1.js |
| digits | 21507 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21517 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21521 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21528 | 29 | — | 0290-3d-plot-1.js |
| digText | 21558 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21567 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21569 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21571 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21575 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21587 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21667 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21676 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21692 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21699 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21872 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21899 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21928 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21949 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21961 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21974 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21987 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22045 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22048 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22077 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22155 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22186 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22227 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22272 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22279 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22285 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22294 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22299 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22305 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22306 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22307 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22311 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22312 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22313 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22321 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22373 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22397 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22454 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22484 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22517 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22541 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22548 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22607 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22614 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22825 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22844 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22887 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22890 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22891 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22893 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22897 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22903 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23018 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23067 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23087 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23222 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23235 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23292 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23413 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23578 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23621 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23822 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23843 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23845 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23856 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23875 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23906 | 1 | — | 0310-3d-plot-3.js |
| pp | 23908 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23911 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23918 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23928 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23935 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23973 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24013 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24021 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24028 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24058 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24060 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24067 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24084 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24098 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24173 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24288 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24358 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24387 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24440 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24465 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24524 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24536 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24788 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24792 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25579 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25592 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25613 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25644 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25864 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25865 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25867 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25876 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25877 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25879 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25882 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25883 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25889 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25900 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25901 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25914 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25947 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25961 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25981 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26004 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26028 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26048 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26065 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26070 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26076 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26090 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26091 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26108 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26134 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26148 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26172 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26185 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26212 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26756 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26762 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26766 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26767 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26768 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26774 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26793 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26851 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26855 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26861 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26869 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26882 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27087 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27144 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27147 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27150 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27151 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27152 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27178 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27185 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27197 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27206 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27226 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27249 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27255 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27259 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27278 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27316 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27360 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27394 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27396 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27397 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27403 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27405 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27417 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27430 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27442 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27453 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27472 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27485 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27507 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27514 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27526 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27531 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27576 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27604 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27619 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27667 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27915 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27940 | 14 | — | 0380-user-definitions.js |
| noteNames | 27955 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27974 | 8 | — | 0380-user-definitions.js |
| noArgument | 27983 | 1 | — | 0380-user-definitions.js |
| savedForm | 27985 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27990 | 30 | — | 0380-user-definitions.js |
| renameDef | 28024 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28035 | 5 | — | 0380-user-definitions.js |
| defsNow | 28073 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28079 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28095 | 1 | — | 0380-user-definitions.js |
| openDefs | 28096 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28251 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28259 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28278 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28306 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28316 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28317 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28326 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28337 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28347 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28391 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28412 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28424 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28437 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28450 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28451 | 28 | — | 0400-history-search-selection.js |
| selKey | 28484 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28485 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28509 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28534 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28542 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28571 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28578 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28592 | 15 | — | 0400-history-search-selection.js |
| selMore | 28607 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28680 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28685 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28697 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28698 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28714 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28723 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28753 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28767 | 7 | — | 0410-memory-keys.js |
| showMemory | 28774 | 11 | — | 0410-memory-keys.js |
| memOp | 28791 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28810 | 1 | — | 0410-memory-keys.js |
| memRecall | 28819 | 3 | — | 0410-memory-keys.js |
| memAdd | 28824 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28894 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28908 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28925 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28930 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28947 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28957 | 5 | — | 0420-what-is-new.js |
| CARDS | 28964 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28972 | 5 | — | 0420-what-is-new.js |
| closeNews | 28979 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28980 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29024 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29047 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29048 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29051 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29062 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29064 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29092 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29098 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29106 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29111 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29120 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29170 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29172 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29188 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29198 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29208 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29216 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29218 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29239 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29261 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29279 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29288 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29305 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29308 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29314 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29323 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29333 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29344 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29369 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29373 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29380 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29401 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29402 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29416 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29422 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29428 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29443 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29547 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29554 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29582 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29588 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29597 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29604 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29611 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29617 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29622 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29627 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29628 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29629 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29638 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29643 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29654 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29661 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29685 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29688 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29705 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29736 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29746 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29751 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29754 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29757 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29761 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29772 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29791 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30013 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30030 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30032 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30040 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30044 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30051 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30060 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30067 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30074 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30097 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30098 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30102 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30114 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30128 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30190 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30223 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30310 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30323 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30360 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30362 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30364 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30367 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30374 | 1 | — | 0440-everyday-calculations.js |
| grown | 30377 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30379 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30458 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30460 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30499 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30506 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30508 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30509 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30511 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30511 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30513 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30515 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30518 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30522 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30522 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30524 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30525 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30526 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30528 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30530 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30543 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30547 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30548 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30552 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30611 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30621 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30631 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30729 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30803 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30852 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30929 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30973 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30983 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31043 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31050 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31052 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31072 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31073 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31074 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31076 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31079 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31080 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31126 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31141 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31145 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31151 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31157 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31204 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31220 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31222 | 5 | — | 0460-statistics-1.js |
| statNum | 31228 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31243 | 5 | — | 0460-statistics-1.js |
| statVal | 31252 | 4 | — | 0460-statistics-1.js |
| statPlain | 31264 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31275 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31287 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31299 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31312 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31319 | 4 | — | 0460-statistics-1.js |
| statMedian | 31329 | 1 | — | 0460-statistics-1.js |
| statSum | 31333 | 5 | — | 0460-statistics-1.js |
| statOne | 31339 | 17 | — | 0460-statistics-1.js |
| allSame | 31359 | 1 | — | 0460-statistics-1.js |
| statLine | 31362 | 17 | — | 0460-statistics-1.js |
| statR2 | 31381 | 10 | — | 0460-statistics-1.js |
| statModels | 31392 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31509 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31523 | 1 | — | 0460-statistics-1.js |
| notePut | 31524 | 1 | — | 0460-statistics-1.js |
| noteSum | 31525 | 1 | — | 0460-statistics-1.js |
| cellPut | 31528 | 1 | — | 0460-statistics-1.js |
| cellSum | 31529 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31530 | 21 | — | 0460-statistics-1.js |
| slipKey | 31579 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31581 | 155 | — | 0460-statistics-1.js |
| importDecode | 31753 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31771 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31792 | 7 | — | 0460-statistics-1.js |
| importParse | 31800 | 33 | — | 0460-statistics-1.js |
| importFailText | 31833 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31847 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31862 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31938 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31962 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31968 | 2 | — | 0460-statistics-1.js |
| noteWord | 31972 | 1 | — | 0460-statistics-1.js |
| noteUses | 31974 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31988 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32678 | 9 | — | 0470-statistics-2.js |
| DISTS | 32688 | 7 | — | 0470-statistics-2.js |
| distCheck | 32697 | 7 | — | 0470-statistics-2.js |
| distPdf | 32705 | 14 | — | 0470-statistics-2.js |
| distMoments | 32740 | 7 | — | 0470-statistics-2.js |
| distRange | 32747 | 8 | — | 0470-statistics-2.js |
| distExpr | 32761 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32776 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32796 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32839 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32867 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32883 | 8 | — | 0470-statistics-2.js |
| tickNum | 32891 | 1 | — | 0470-statistics-2.js |
| binStep | 32895 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32906 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32908 | 1 | — | 0470-statistics-2.js |
| statsNow | 32914 | 1 | — | 0470-statistics-2.js |
| statsWith | 32921 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32933 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32956 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32970 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33724 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33730 | 5 | — | 0470-statistics-2.js |
| unitKind | 33748 | 1 | — | 0470-statistics-2.js |
| convUnits | 33751 | 1 | — | 0470-statistics-2.js |
| unitShort | 33753 | 1 | — | 0470-statistics-2.js |
| unitName | 33755 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33757 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33758 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33760 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33762 | 4 | — | 0470-statistics-2.js |
| plainText | 33772 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33774 | 6 | — | 0470-statistics-2.js |
| currencySign | 33781 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33788 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33790 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33793 | 1 | — | 0470-statistics-2.js |
| unitParts | 33795 | 13 | — | 0470-statistics-2.js |
| unitWords | 33809 | 1 | — | 0470-statistics-2.js |
| unitFind | 33811 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33833 | 33 | — | 0470-statistics-2.js |
| openConverter | 33868 | 5 | — | 0470-statistics-2.js |
| convertPane | 33880 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33887 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34351 | 1 | — | 0480-tools-1.js |
| toolMatches | 34352 | 6 | — | 0480-tools-1.js |
| toolTexts | 34363 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34376 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34385 | 4 | — | 0480-tools-1.js |
| toolMoment | 34394 | 1 | — | 0480-tools-1.js |
| toolCopy | 34395 | 1 | — | 0480-tools-1.js |
| toolKeep | 34396 | 1 | — | 0480-tools-1.js |
| toolMemo | 34398 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34399 | 1 | — | 0480-tools-1.js |
| itApi | 34400 | 8 | — | 0480-tools-1.js |
| loadCAD | 34409 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34415 | 4 | — | 0480-tools-1.js |
| cadApi | 34419 | 12 | — | 0480-tools-1.js |
| openCAD | 34431 | 4 | — | 0480-tools-1.js |
| pickCad | 34437 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34462 | 8 | — | 0480-tools-1.js |
| cadArrived | 34470 | 26 | — | 0480-tools-1.js |
| loadAR | 34497 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34500 | 4 | — | 0480-tools-1.js |
| arApi | 34506 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34513 | 3 | — | 0480-tools-1.js |
| loadTech | 34519 | 4 | — | 0480-tools-1.js |
| jsonOf | 34523 | 1 | — | 0480-tools-1.js |
| techApi | 34524 | 23 | — | 0480-tools-1.js |
| openTech | 34547 | 3 | — | 0480-tools-1.js |
| openToolLine | 34551 | 1 | — | 0480-tools-1.js |
| itKindOf | 34556 | 17 | — | 0480-tools-1.js |
| itWork | 34573 | 4 | — | 0480-tools-1.js |
| itPreview | 34578 | 8 | — | 0480-tools-1.js |
| itCommit | 34587 | 13 | — | 0480-tools-1.js |
| updateItBand | 34603 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34619 | 3 | — | 0480-tools-1.js |
| useTool | 34622 | 11 | — | 0480-tools-1.js |
| toolRow | 34633 | 5 | — | 0480-tools-1.js |
| openTools | 34638 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34704 | 2 | — | 0480-tools-1.js |
| PV | 34707 | 23 | — | 0480-tools-1.js |
| PHYS | 34732 | 146 | — | 0480-tools-1.js |
| typedSig | 34880 | 8 | — | 0480-tools-1.js |
| sigRound | 34892 | 17 | — | 0480-tools-1.js |
| unitShow | 34910 | 1 | — | 0480-tools-1.js |
| supNum | 34911 | 1 | — | 0480-tools-1.js |
| unitDim | 34914 | 8 | — | 0480-tools-1.js |
| closedExpr | 34925 | 1 | — | 0480-tools-1.js |
| physValue | 34926 | 16 | — | 0480-tools-1.js |
| physParse | 34943 | 6 | — | 0480-tools-1.js |
| physAsk | 34962 | 1 | — | 0480-tools-1.js |
| physGate | 34964 | 21 | — | 0480-tools-1.js |
| physSolve | 34985 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35037 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35234 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35235 | 1 | — | 0480-tools-1.js |
| prRng | 35238 | 5 | — | 0480-tools-1.js |
| prGcd | 35243 | 1 | — | 0480-tools-1.js |
| prQ | 35244 | 1 | — | 0480-tools-1.js |
| prQtext | 35245 | 1 | — | 0480-tools-1.js |
| prPoly | 35248 | 9 | — | 0480-tools-1.js |
| prMake | 35258 | 75 | — | 0480-tools-1.js |
| prSteps | 35334 | 1 | — | 0480-tools-1.js |
| prAsk | 35335 | 6 | — | 0480-tools-1.js |
| prAnswer | 35342 | 8 | — | 0480-tools-1.js |
| prParts | 35351 | 7 | — | 0480-tools-1.js |
| prJudge | 35359 | 23 | — | 0480-tools-1.js |
| prHint | 35383 | 11 | — | 0480-tools-1.js |
| prRedo | 35394 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35395 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35396 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35400 | 2 | — | 0480-tools-1.js |
| prIsIT | 35402 | 1 | — | 0480-tools-1.js |
| prSub | 35403 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35404 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35405 | 76 | — | 0480-tools-1.js |
| prAskIT | 35481 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35507 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35519 | 18 | — | 0480-tools-1.js |
| prHintIT | 35538 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35566 | 32 | — | 0480-tools-1.js |
| itGoName | 35714 | 6 | — | 0490-tools-2.js |
| itGo | 35720 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35725 | 23 | — | 0490-tools-2.js |
| openITIndex | 35748 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35762 | 13 | — | 0490-tools-2.js |
| prPrint | 35775 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35785 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35895 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35979 | 1 | — | 0490-tools-2.js |
| cardOf | 35988 | 1 | — | 0490-tools-2.js |
| levelName | 35989 | 1 | — | 0490-tools-2.js |
| openLearn | 35990 | 30 | — | 0490-tools-2.js |
| cardGraph | 36021 | 37 | — | 0490-tools-2.js |
| cardExample | 36062 | 18 | — | 0490-tools-2.js |
| cardSection | 36080 | 1 | — | 0490-tools-2.js |
| symLearned | 36097 | 1 | — | 0490-tools-2.js |
| symDictInto | 36098 | 25 | — | 0490-tools-2.js |
| symExample | 36127 | 7 | — | 0490-tools-2.js |
| symSlider | 36135 | 28 | — | 0490-tools-2.js |
| openSymCard | 36164 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36191 | 33 | — | 0490-tools-2.js |
| openCard | 36225 | 34 | — | 0490-tools-2.js |
| autoArgs | 36260 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36261 | 27 | — | 0490-tools-2.js |
| keyWhere | 36292 | 8 | — | 0490-tools-2.js |
| howShown | 36300 | 1 | — | 0490-tools-2.js |
| howGo | 36301 | 1 | — | 0490-tools-2.js |
| howRow | 36302 | 9 | — | 0490-tools-2.js |
| cardForLine | 36312 | 24 | — | 0490-tools-2.js |
| cardKeys | 36337 | 1 | — | 0490-tools-2.js |
| cardHow | 36342 | 7 | — | 0490-tools-2.js |
| lsE | 36350 | 1 | — | 0490-tools-2.js |
| lsS | 36351 | 1 | — | 0490-tools-2.js |
| ownText | 36353 | 1 | — | 0490-tools-2.js |
| lessonFill | 36364 | 10 | — | 0490-tools-2.js |
| prHow | 36376 | 1 | — | 0490-tools-2.js |
| unitSheet | 36379 | 10 | — | 0490-tools-2.js |
| newestLine | 36392 | 1 | — | 0490-tools-2.js |
| openToolId | 36393 | 1 | — | 0490-tools-2.js |
| open3dTry | 36394 | 7 | — | 0490-tools-2.js |
| needLine | 36401 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36402 | 36 | — | 0490-tools-2.js |
| openAppCard | 36438 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36457 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36462 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36470 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36482 | 8 | — | 0500-lists.js |
| openLists | 36490 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36514 | 2 | — | 0510-result-actions.js |
| copyActs | 36516 | 1 | — | 0510-result-actions.js |
| valueSheet | 36517 | 6 | — | 0510-result-actions.js |
| resultSheet | 36531 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36544 | 7 | — | 0510-result-actions.js |
| keepResult | 36559 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36569 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36745 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36953 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36995 | 1 | — | 0520-settings.js |
| updateChips | 36996 | 12 | — | 0520-settings.js |
| fitBar | 37016 | 6 | — | 0520-settings.js |
| fitEntry | 37041 | 27 | — | 0520-settings.js |
| fieldInSight | 37070 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37080 | 10 | — | 0520-settings.js |
| precisionOther | 37091 | 6 | — | 0520-settings.js |
| cycle | 37097 | 7 | — | 0520-settings.js |
| quickNow | 37108 | 1 | — | 0520-settings.js |
| quickSheet | 37109 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37131 | 6 | — | 0520-settings.js |
| saveSettings | 37142 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37160 | 5 | — | 0530-about.js |
| shareApp | 37166 | 6 | — | 0530-about.js |
| sendFeedback | 37174 | 9 | — | 0530-about.js |
| openAbout | 37183 | 53 | — | 0530-about.js |
| loadLicenses | 37237 | 10 | — | 0530-about.js |
| openLicenses | 37247 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37276 | 1 | — | 0540-pro.js |
| proPrompt | 37282 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37319 | 5 | — | 0540-pro.js |
| openTerms | 37327 | 1 | — | 0540-pro.js |
| cautionLine | 37333 | 4 | — | 0540-pro.js |
| joinSentences | 37338 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37343 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37355 | 1 | — | 0540-pro.js |
| PRO_LINE | 37357 | 24 | — | 0540-pro.js |
| PRO_INFO | 37382 | 32 | — | 0540-pro.js |
| proFeatures | 37418 | 7 | — | 0540-pro.js |
| proIco | 37448 | 6 | — | 0540-pro.js |
| freeFeatures | 37455 | 6 | — | 0540-pro.js |
| openPro | 37461 | 7 | — | 0540-pro.js |
| proStrip | 37472 | 18 | — | 0540-pro.js |
| fillPro | 37490 | 78 | — | 0540-pro.js |
| buyPro | 37568 | 4 | — | 0540-pro.js |
| restorePro | 37572 | 5 | — | 0540-pro.js |
| proChanged | 37578 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37594 | 30 | — | 0550-export.js |
| plainNumber | 37629 | 4 | — | 0550-export.js |
| clearHistImport | 37641 | 4 | histImport | 0550-export.js |
| importHistory | 37645 | 6 | histImport | 0550-export.js |
| csvContext | 37666 | 6 | — | 0550-export.js |
| readContext | 37672 | 13 | — | 0550-export.js |
| mapSnapshot | 37685 | 1 | — | 0550-export.js |
| fitFormOk | 37690 | 1 | — | 0550-export.js |
| histArith | 37691 | 1 | — | 0550-export.js |
| histValueOk | 37692 | 1 | — | 0550-export.js |
| saysExact | 37695 | 1 | — | 0550-export.js |
| keptValueOk | 37696 | 1 | — | 0550-export.js |
| histDec | 37704 | 1 | — | 0550-export.js |
| histKindCell | 37712 | 1 | — | 0550-export.js |
| histValueCell | 37720 | 1 | — | 0550-export.js |
| histSolFits | 37723 | 9 | — | 0550-export.js |
| histValueFits | 37735 | 21 | — | 0550-export.js |
| histToolFromFile | 37760 | 15 | — | 0550-export.js |
| exprForm | 37779 | 1 | — | 0550-export.js |
| histKeyExpr | 37780 | 1 | — | 0550-export.js |
| histFromComma | 37782 | 7 | — | 0550-export.js |
| histFromFile | 37793 | 6 | — | 0550-export.js |
| histExprFromFile | 37802 | 4 | — | 0550-export.js |
| histMinute | 37808 | 1 | — | 0550-export.js |
| histFileSame | 37821 | 23 | — | 0550-export.js |
| histAnswerKey | 37847 | 6 | — | 0550-export.js |
| histSameLine | 37856 | 2 | — | 0550-export.js |
| renumberRead | 37862 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37877 | 6 | — | 0550-export.js |
| parseHistoryFile | 37884 | 98 | — | 0550-export.js |
| histCsvKey | 38007 | 1 | — | 0550-export.js |
| readHistoryFile | 38016 | 85 | histPinned | 0550-export.js |
| historyFileText | 38105 | 1 | — | 0550-export.js |
| exportHistory | 38108 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38132 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38137 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38145 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38155 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38161 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38170 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38188 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38218 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38241 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38253 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38264 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38302 | 7 | — | 0570-back-pause.js |
| resetKeys | 38313 | 5 | — | 0570-back-pause.js |
| resetSheet | 38318 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38343 | 12 | — | 0570-back-pause.js |
| undoReady | 38357 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38361 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38363 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38366 | 7 | — | 0570-back-pause.js |
| resetAll | 38373 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38403 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38412 | 23 | — | 0570-back-pause.js |
| defsOf | 38435 | 1 | — | 0570-back-pause.js |
| namesGone | 38437 | 10 | — | 0570-back-pause.js |
| putBackLater | 38450 | 7 | — | 0570-back-pause.js |
| lostSheet | 38459 | 10 | — | 0570-back-pause.js |
| resetUndo | 38469 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38530 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38539 | 4 | — | 0570-back-pause.js |
| plainObj | 38543 | 1 | — | 0570-back-pause.js |
| keptInner | 38545 | 1 | — | 0570-back-pause.js |
| nameOk | 38547 | 1 | — | 0570-back-pause.js |
| textOk | 38548 | 1 | — | 0570-back-pause.js |
| defVarOk | 38549 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38550 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38553 | 2 | — | 0570-back-pause.js |
| backupValue | 38556 | 57 | — | 0570-back-pause.js |
| backupCheck | 38616 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38665 | 4 | — | 0570-back-pause.js |
| utf8Size | 38690 | 10 | — | 0570-back-pause.js |
| megabytes | 38700 | 1 | — | 0570-back-pause.js |
| groupedInt | 38701 | 1 | — | 0570-back-pause.js |
| backupOver | 38703 | 35 | — | 0570-back-pause.js |
| backupData | 38739 | 24 | — | 0570-back-pause.js |
| backupExport | 38763 | 31 | — | 0570-back-pause.js |
| backupSaved | 38795 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38809 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38827 | 13 | — | 0570-back-pause.js |
| backupArrived | 38841 | 7 | — | 0570-back-pause.js |
| backupSheet | 38849 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38879 | 1 | — | 0570-back-pause.js |
| defineEach | 38881 | 13 | — | 0570-back-pause.js |
| backupApply | 38894 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38945 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38946 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38979 | 3 | — | 0580-boot.js |
| activeSkin | 38982 | 1 | — | 0580-boot.js |
| skinFace | 38984 | 6 | — | 0580-boot.js |
| openSettingAt | 38991 | 8 | — | 0580-boot.js |
| openThemes | 39000 | 5 | — | 0580-boot.js |
| closeSkinTip | 39010 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39011 | 21 | skinTip | 0580-boot.js |
| tellBars | 39035 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39045 | 7 | — | 0580-boot.js |
| addKeyHint | 39053 | 4 | — | 0580-boot.js |
| syncKeyHints | 39057 | 6 | — | 0580-boot.js |
| fitKeyHints | 39065 | 13 | — | 0580-boot.js |
| applyTheme | 39079 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39110 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39135 | 19 | — | 0580-boot.js |
| chooseLanguage | 39157 | 5 | — | 0580-boot.js |
| langAutoLabel | 39163 | 5 | — | 0580-boot.js |
| langAutoNote | 39168 | 1 | — | 0580-boot.js |
| setLanguage | 39169 | 25 | — | 0580-boot.js |
| laterScript | 39222 | 21 | — | 0580-boot.js |
| holdTaps | 39244 | 8 | — | 0580-boot.js |
| boot | 39252 | 33 | — | 0580-boot.js |
| startupMark | 39290 | 8 | — | 0580-boot.js |
| startEngine | 39305 | 44 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39349 | 7 | — | 0580-boot.js |
