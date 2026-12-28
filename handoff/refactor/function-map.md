# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,535、ページの関数の一番上の関数 1,815、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24897 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33089 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32107 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26317 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5860 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34012 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24641 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27772 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29910 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14967 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36878 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18349 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26987 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23726 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9847 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21032 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35162 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22719 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21804 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18572 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12371 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23518 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31700 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28201 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19136 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34857 | 146 | tools | 0480-tools-1.js |
| revShells | 17828 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18092 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5156 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15671 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12541 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1923 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2918 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1744 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11589 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1930 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2423 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28382 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 8955 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2885 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28495 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31979 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1927 | 60 | 2 | keepLine, releaseKept |
| histSel | 1904 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1932 | 8 | 2 | liveCell, liveCellOff |
| page | 2214 | 8 | 2 | setPage, settingsChanged |
| sugData | 13709 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1906 | 5 | 2 | memAdd, memOp |
| backupTip | 39078 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1904 | 4 | 2 | closeNews, showNews |
| fromBand | 1933 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5782 | 4 | 2 | commit, commitWork |
| stopping | 5782 | 4 | 2 | commit, commitWork |
| ansLater | 581 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39143 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1904 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1932 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2003 | 2 | 2 | autoFold, foldKeys |
| refitT | 895 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 981 | 1 | 2 | openSettings, saveSettings |
| livePending | 1931 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3687 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5782 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13030 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13709 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37772 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38386 | 1 | 2 | fileSaved, saveText |
| S | 944 | 81 | 1 | openSettings |
| NF | 1013 | 46 | 1 | applyNumFmt |
| commaMode | 1013 | 30 | 1 | applyNumFmt |
| engineReady | 3687 | 13 | 1 | tryEngine |
| ansNos | 1762 | 10 | 1 | setAnsNos |
| PRO | 1302 | 6 | 1 | proChanged |
| dualKeys | 2423 | 6 | 1 | applyDualKeys |
| keysFolded | 2467 | 6 | 1 | foldKeys |
| rpnKeys | 2378 | 5 | 1 | buildKeypad |
| histTouching | 1946 | 4 | 1 | histTouchEnd |
| digitsSeen | 29326 | 4 | 1 | digitsMark |
| histReveal | 1936 | 3 | 1 | revealHistLine |
| pinch | 2063 | 3 | 1 | bindPinch |
| engineName | 37284 | 3 | 1 | tryEngine |
| ansFromPage | 591 | 2 | 1 | setAnsFromPage |
| liveRes | 1931 | 2 | 1 | showPreview |
| progEl | 2595 | 2 | 1 | progBand |
| rpnEl | 2795 | 2 | 1 | rpnPaint |
| previewTimer | 3687 | 2 | 1 | exprChanged |
| busyTimer | 5782 | 2 | 1 | commitWork |
| flashTimer | 6153 | 2 | 1 | flashRecorded |
| iRad | 16082 | 2 | 1 | computeCurveSolid |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 341 | 1 | — | 0020-helpers.js |
| trf | 345 | 1 | — | 0020-helpers.js |
| vibrate | 350 | 1 | — | 0020-helpers.js |
| toast | 355 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 384 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 389 | 7 | toastTimer | 0020-helpers.js |
| copyText | 398 | 4 | — | 0020-helpers.js |
| openUrl | 402 | 4 | — | 0020-helpers.js |
| manualLang | 416 | 1 | — | 0020-helpers.js |
| manualUrl | 417 | 1 | — | 0020-helpers.js |
| manualPdf | 418 | 1 | — | 0020-helpers.js |
| loadManual | 419 | 11 | — | 0020-helpers.js |
| openManualWeb | 431 | 4 | — | 0020-helpers.js |
| openManual | 436 | 13 | — | 0020-helpers.js |
| toolNorm | 451 | 1 | — | 0020-helpers.js |
| renderManual | 452 | 35 | — | 0020-helpers.js |
| manualGo | 487 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 545 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 597 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 873 | 1 | — | 0040-settings.js |
| clampText | 874 | 1 | — | 0040-settings.js |
| textFactor | 875 | 1 | — | 0040-settings.js |
| textScale | 876 | 1 | — | 0040-settings.js |
| histScale | 877 | 1 | — | 0040-settings.js |
| wrapMode | 885 | 1 | — | 0040-settings.js |
| wrapChars | 886 | 1 | — | 0040-settings.js |
| applyWrap | 887 | 5 | — | 0040-settings.js |
| applyTextSize | 896 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 912 | 5 | refitT | 0040-settings.js |
| setTextFactor | 919 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 995 | 4 | — | 0050-number-format.js |
| localeFormat | 1002 | 11 | — | 0050-number-format.js |
| groupLike | 1020 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1035 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1075 | 14 | — | 0050-number-format.js |
| isDigit | 1089 | 1 | — | 0050-number-format.js |
| dotInComma | 1091 | 1 | — | 0050-number-format.js |
| ungroupDots | 1097 | 5 | — | 0050-number-format.js |
| unApart | 1105 | 1 | — | 0050-number-format.js |
| toInternal | 1106 | 12 | — | 0050-number-format.js |
| basedPoint | 1119 | 1 | — | 0050-number-format.js |
| toDisplay | 1124 | 1 | — | 0050-number-format.js |
| answerDisplay | 1126 | 1 | — | 0050-number-format.js |
| withSigns | 1127 | 7 | — | 0050-number-format.js |
| displayed | 1134 | 8 | — | 0050-number-format.js |
| mathSource | 1159 | 13 | — | 0050-number-format.js |
| commaMath | 1173 | 17 | — | 0050-number-format.js |
| decSign | 1191 | 1 | — | 0050-number-format.js |
| digitSpaces | 1203 | 27 | — | 0050-number-format.js |
| groupedRun | 1233 | 11 | — | 0050-number-format.js |
| barsProblem | 1247 | 5 | — | 0050-number-format.js |
| formatProblem | 1253 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1303 | 8 | — | 0060-pro.js |
| proOffered | 1311 | 1 | — | 0060-pro.js |
| hasPro | 1312 | 1 | — | 0060-pro.js |
| proGate | 1383 | 6 | — | 0060-pro.js |
| maxPrecision | 1389 | 1 | — | 0060-pro.js |
| try3dLeft | 1399 | 4 | — | 0060-pro.js |
| can3d | 1403 | 1 | — | 0060-pro.js |
| may3d | 1405 | 1 | — | 0060-pro.js |
| open3dOk | 1407 | 6 | — | 0060-pro.js |
| startTry3d | 1413 | 6 | — | 0060-pro.js |
| endTry3d | 1420 | 7 | — | 0060-pro.js |
| showTry3d | 1427 | 1 | — | 0060-pro.js |
| trycadLeft | 1432 | 1 | — | 0060-pro.js |
| trycadMark | 1436 | 1 | — | 0060-pro.js |
| trycadWasOn | 1437 | 1 | — | 0060-pro.js |
| cadOk | 1438 | 12 | — | 0060-pro.js |
| endTrycad | 1450 | 6 | — | 0060-pro.js |
| left3d | 1458 | 6 | — | 0060-pro.js |
| reviewApi | 1488 | 4 | — | 0060-pro.js |
| reviewRec | 1492 | 1 | — | 0060-pro.js |
| installTime | 1500 | 6 | — | 0060-pro.js |
| reviewWhy | 1507 | 22 | — | 0060-pro.js |
| reviewMoment | 1530 | 6 | — | 0060-pro.js |
| askReview | 1536 | 6 | — | 0060-pro.js |
| reviewNote | 1542 | 1 | — | 0060-pro.js |
| noteUse | 1548 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1553 | 9 | — | 0060-pro.js |
| reviewDone | 1563 | 7 | — | 0060-pro.js |
| decimalsOnly | 1577 | 1 | — | 0060-pro.js |
| withFraction | 1579 | 1 | — | 0060-pro.js |
| optsFor | 1580 | 4 | — | 0060-pro.js |
| addNotes | 1587 | 4 | — | 0060-pro.js |
| exactBeside | 1594 | 4 | — | 0060-pro.js |
| plainerForms | 1598 | 19 | — | 0060-pro.js |
| engineOpts | 1617 | 7 | — | 0060-pro.js |
| timeLimit | 1649 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1667 | 14 | — | 0070-history.js |
| histLineCheck | 1709 | 16 | — | 0070-history.js |
| validAnsNo | 1725 | 1 | — | 0070-history.js |
| histNoOf | 1743 | 1 | — | 0070-history.js |
| numberLines | 1746 | 6 | histNo | 0070-history.js |
| ansSkip | 1761 | 1 | — | 0070-history.js |
| setAnsNos | 1770 | 4 | ansNos | 0070-history.js |
| ansOf | 1776 | 13 | — | 0070-history.js |
| ansFollowHistory | 1791 | 9 | — | 0070-history.js |
| ansOfNow | 1801 | 7 | — | 0070-history.js |
| keepAsAns | 1810 | 15 | — | 0070-history.js |
| ansAgain | 1825 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1848 | 6 | — | 0070-history.js |
| ansNowAt | 1855 | 6 | — | 0070-history.js |
| toAsk | 1876 | 1 | — | 0070-history.js |
| askUses | 1877 | 16 | — | 0070-history.js |
| saveHistoryNow | 1894 | 1 | — | 0070-history.js |
| trimHistory | 1897 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1957 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1963 | 1 | — | 0080-elements-1.js |
| histUser | 1964 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1965 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1991 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 2006 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 2017 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2039 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2045 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2064 | 1 | — | 0080-elements-1.js |
| pinchApply | 2067 | 9 | — | 0080-elements-1.js |
| freezeLong | 2080 | 9 | — | 0080-elements-1.js |
| thawLong | 2089 | 1 | — | 0080-elements-1.js |
| bindPinch | 2090 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2200 | 1 | — | 0080-elements-1.js |
| makeKey | 2239 | 46 | — | 0080-elements-1.js |
| bindPress | 2288 | 25 | — | 0080-elements-1.js |
| openVarPop | 2316 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2328 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2334 | 1 | — | 0080-elements-1.js |
| symPage | 2338 | 23 | — | 0080-elements-1.js |
| symFields | 2362 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2379 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2425 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2448 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2449 | 12 | — | 0080-elements-1.js |
| foldKeys | 2468 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2484 | 35 | — | 0080-elements-1.js |
| setPage | 2519 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2532 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2545 | 9 | — | 0080-elements-1.js |
| progOn | 2565 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2566 | 4 | — | 0080-elements-1.js |
| progType | 2571 | 7 | — | 0080-elements-1.js |
| progInt | 2579 | 5 | — | 0080-elements-1.js |
| progParts | 2584 | 11 | — | 0080-elements-1.js |
| progBand | 2596 | 10 | progEl | 0080-elements-1.js |
| progSave | 2606 | 1 | — | 0080-elements-1.js |
| rpnClean | 2622 | 10 | — | 0080-elements-1.js |
| rpnItem | 2633 | 8 | — | 0080-elements-1.js |
| rpnLine | 2642 | 1 | — | 0080-elements-1.js |
| rpnFill | 2644 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2651 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2658 | 1 | — | 0080-elements-1.js |
| rpnSave | 2660 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2661 | 1 | — | 0080-elements-1.js |
| rpnKey | 2665 | 7 | — | 0080-elements-1.js |
| rpnArg | 2675 | 14 | — | 0080-elements-1.js |
| rpnWork | 2692 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2702 | 1 | — | 0080-elements-1.js |
| rpnTake | 2703 | 16 | — | 0080-elements-1.js |
| rpnOp | 2719 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2744 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2755 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2766 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2772 | 7 | — | 0080-elements-1.js |
| rpnShown | 2783 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2796 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2825 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2828 | 6 | — | 0080-elements-1.js |
| progRefresh | 2835 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2840 | 37 | — | 0080-elements-1.js |
| offerUndo | 2886 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2891 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2909 | 6 | — | 0080-elements-1.js |
| nfOpts | 2919 | 1 | — | 0080-elements-1.js |
| tgt | 2923 | 1 | — | 0080-elements-1.js |
| boxed | 2923 | 1 | — | 0080-elements-1.js |
| targetChanged | 2926 | 1 | — | 0080-elements-1.js |
| boxSelected | 2928 | 1 | — | 0080-elements-1.js |
| stepOver | 2930 | 1 | — | 0080-elements-1.js |
| insert | 2931 | 34 | — | 0080-elements-1.js |
| naturalKey | 2970 | 17 | — | 0080-elements-1.js |
| naturalMove | 2989 | 11 | — | 0080-elements-1.js |
| mlOn | 3008 | 1 | — | 0080-elements-1.js |
| mlSetup | 3019 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3050 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3052 | 1 | — | 0080-elements-1.js |
| mlFromField | 3056 | 22 | — | 0080-elements-1.js |
| mlPlain | 3078 | 5 | — | 0080-elements-1.js |
| mlChanged | 3085 | 9 | — | 0080-elements-1.js |
| mlText | 3094 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3095 | 2 | — | 0080-elements-1.js |
| mlWords | 3098 | 5 | — | 0080-elements-1.js |
| mlInsert | 3104 | 14 | — | 0080-elements-1.js |
| mlAction | 3119 | 8 | — | 0080-elements-1.js |
| action | 3127 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3217 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3336 | 14 | — | 0080-elements-1.js |
| autosize | 3350 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3372 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3379 | 15 | — | 0080-elements-1.js |
| revealX | 3394 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3417 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3452 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3453 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3489 | 1 | — | 0086-key-modes.js |
| kmParen | 3491 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3497 | 5 | — | 0086-key-modes.js |
| kmBuild | 3502 | 12 | — | 0086-key-modes.js |
| firstModes | 3515 | 5 | — | 0086-key-modes.js |
| kmTitle | 3528 | 1 | — | 0086-key-modes.js |
| kmChoose | 3529 | 5 | — | 0086-key-modes.js |
| kmSet | 3534 | 4 | — | 0086-key-modes.js |
| kmSync | 3539 | 23 | — | 0086-key-modes.js |
| kmLeave | 3563 | 1 | — | 0086-key-modes.js |
| focusExpr | 3564 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3578 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3597 | 9 | — | 0090-elements-2.js |
| givenExpr | 3613 | 42 | — | 0090-elements-2.js |
| stopped | 3656 | 1 | — | 0090-elements-2.js |
| partOnly | 3658 | 14 | — | 0090-elements-2.js |
| leftOver | 3673 | 4 | — | 0090-elements-2.js |
| normalizeField | 3677 | 7 | — | 0090-elements-2.js |
| noteField | 3694 | 9 | — | 0090-elements-2.js |
| stepField | 3703 | 13 | — | 0090-elements-2.js |
| syncTyping | 3718 | 1 | — | 0090-elements-2.js |
| exprChanged | 3719 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3740 | 1 | — | 0090-elements-2.js |
| asRead | 3741 | 1 | — | 0090-elements-2.js |
| treeProblem | 3749 | 28 | — | 0090-elements-2.js |
| isOpen | 3778 | 1 | — | 0090-elements-2.js |
| updateMathView | 3782 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3815 | 9 | — | 0090-elements-2.js |
| mathMarks | 3827 | 9 | — | 0090-elements-2.js |
| naturalSource | 3842 | 8 | — | 0090-elements-2.js |
| revealAt | 3850 | 10 | — | 0090-elements-2.js |
| revealIn | 3861 | 5 | — | 0090-elements-2.js |
| inputNotes | 3912 | 72 | — | 0090-elements-2.js |
| withNotes | 3986 | 10 | — | 0090-elements-2.js |
| previewFor | 3998 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4023 | 9 | — | 0090-elements-2.js |
| previewRefs | 4035 | 9 | — | 0090-elements-2.js |
| stopPreview | 4046 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4047 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4086 | 17 | — | 0090-elements-2.js |
| resultOf | 4105 | 1 | — | 0090-elements-2.js |
| shownText | 4106 | 6 | — | 0090-elements-2.js |
| displayResult | 4112 | 7 | — | 0090-elements-2.js |
| typedAgain | 4123 | 5 | — | 0090-elements-2.js |
| copyResultText | 4128 | 5 | — | 0090-elements-2.js |
| latexOf | 4136 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4170 | 20 | — | 0090-elements-2.js |
| ungroupText | 4192 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4198 | 4 | — | 0090-elements-2.js |
| resultText | 4202 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4213 | 40 | — | 0090-elements-2.js |
| supText | 4266 | 1 | — | 0090-elements-2.js |
| topApprox | 4268 | 13 | — | 0090-elements-2.js |
| answerWords | 4284 | 6 | — | 0090-elements-2.js |
| resultLines | 4291 | 7 | — | 0090-elements-2.js |
| hasUnits | 4299 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4307 | 7 | — | 0090-elements-2.js |
| numberNodes | 4317 | 41 | — | 0090-elements-2.js |
| plainInto | 4359 | 14 | — | 0090-elements-2.js |
| groupText | 4379 | 14 | — | 0090-elements-2.js |
| mathWords | 4397 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4461 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4492 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4529 | 7 | — | 0090-elements-2.js |
| showResult | 4536 | 20 | — | 0090-elements-2.js |
| showReply | 4556 | 1 | — | 0090-elements-2.js |
| fitLines | 4559 | 34 | — | 0090-elements-2.js |
| isMathWord | 4596 | 1 | — | 0090-elements-2.js |
| mathResult | 4599 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4813 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4814 | 6 | — | 0090-elements-2.js |
| argName | 4900 | 8 | — | 0090-elements-2.js |
| argNames | 4908 | 1 | — | 0090-elements-2.js |
| kindText | 4909 | 7 | — | 0090-elements-2.js |
| localMessage | 4918 | 16 | — | 0090-elements-2.js |
| sayable | 4942 | 1 | — | 0090-elements-2.js |
| POLE | 4943 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4944 | 1 | — | 0090-elements-2.js |
| typedCall | 4946 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4950 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4961 | 1 | — | 0100-giac-1.js |
| casKind | 4965 | 4 | — | 0100-giac-1.js |
| lateReply | 4969 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4971 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4984 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4985 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4995 | 7 | — | 0100-giac-1.js |
| casHint | 5003 | 13 | — | 0100-giac-1.js |
| casLoad | 5019 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5023 | 9 | — | 0100-giac-1.js |
| casFailText | 5034 | 1 | — | 0100-giac-1.js |
| casPlain | 5041 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5042 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5047 | 6 | — | 0100-giac-1.js |
| casChecks | 5056 | 1 | — | 0100-giac-1.js |
| casSame | 5057 | 1 | — | 0100-giac-1.js |
| casClose | 5057 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5058 | 1 | — | 0100-giac-1.js |
| casCheck | 5058 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5065 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5095 | 21 | — | 0100-giac-1.js |
| casAngled | 5121 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5127 | 16 | — | 0100-giac-1.js |
| casSigned | 5146 | 9 | — | 0100-giac-1.js |
| casTry | 5156 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5304 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5327 | 65 | — | 0100-giac-1.js |
| whyNone | 5393 | 6 | — | 0100-giac-1.js |
| topArgs | 5400 | 10 | — | 0100-giac-1.js |
| orderNote | 5412 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5415 | 1 | — | 0100-giac-1.js |
| engineForm | 5416 | 1 | — | 0100-giac-1.js |
| exactAgain | 5427 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5438 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5476 | 15 | — | 0100-giac-1.js |
| quantityName | 5491 | 1 | — | 0100-giac-1.js |
| dimText | 5493 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5505 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5515 | 11 | — | 0100-giac-1.js |
| targetOf | 5527 | 19 | — | 0100-giac-1.js |
| dimSum | 5547 | 1 | — | 0100-giac-1.js |
| powersOf | 5548 | 1 | — | 0100-giac-1.js |
| sourceOf | 5550 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5569 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5570 | 1 | — | 0100-giac-1.js |
| otherKind | 5571 | 1 | — | 0100-giac-1.js |
| nearKind | 5574 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5632 | 25 | — | 0100-giac-1.js |
| showPreview | 5665 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5677 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5678 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5679 | 39 | — | 0100-giac-1.js |
| inchHint | 5721 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5735 | 1 | — | 0100-giac-1.js |
| symbolNote | 5738 | 21 | — | 0100-giac-1.js |
| inNote | 5760 | 4 | — | 0100-giac-1.js |
| inchNote | 5764 | 10 | — | 0100-giac-1.js |
| cutMessage | 5775 | 6 | — | 0100-giac-1.js |
| STARTING | 5782 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5797 | 1 | — | 0100-giac-1.js |
| fieldStep | 5798 | 1 | — | 0100-giac-1.js |
| later | 5799 | 1 | — | 0100-giac-1.js |
| waits | 5800 | 1 | — | 0100-giac-1.js |
| commit | 5821 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5840 | 5 | — | 0100-giac-1.js |
| unanswered | 5847 | 7 | — | 0100-giac-1.js |
| exactCame | 5857 | 3 | — | 0100-giac-1.js |
| commitWork | 5860 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6145 | 1 | — | 0100-giac-1.js |
| keptStale | 6146 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6150 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6154 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6165 | 11 | — | 0100-giac-1.js |
| keepLine | 6176 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6217 | 20 | — | 0100-giac-1.js |
| releaseKept | 6239 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6271 | 1 | — | 0100-giac-1.js |
| keptCut | 6278 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6329 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6354 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6387 | 16 | — | 0100-giac-1.js |
| definitionKept | 6405 | 23 | — | 0100-giac-1.js |
| definitionMade | 6428 | 11 | — | 0100-giac-1.js |
| setInput | 6439 | 12 | — | 0100-giac-1.js |
| hasAns | 6457 | 1 | — | 0110-giac-2.js |
| ansResolved | 6458 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6479 | 7 | — | 0110-giac-2.js |
| announce | 6511 | 7 | — | 0110-giac-2.js |
| formBoxes | 6544 | 1 | — | 0110-giac-2.js |
| cfRow | 6546 | 1 | — | 0110-giac-2.js |
| cfCol | 6547 | 1 | — | 0110-giac-2.js |
| cfOp | 6548 | 1 | — | 0110-giac-2.js |
| cfBig | 6549 | 1 | — | 0110-giac-2.js |
| cfT | 6550 | 1 | — | 0110-giac-2.js |
| cfLbl | 6551 | 1 | — | 0110-giac-2.js |
| textWidth | 6651 | 1 | — | 0110-giac-2.js |
| cfTeX | 6653 | 1 | — | 0110-giac-2.js |
| renderTeX | 6654 | 4 | — | 0110-giac-2.js |
| scanBox | 6662 | 11 | — | 0110-giac-2.js |
| boxText | 6674 | 5 | — | 0110-giac-2.js |
| asUnknown | 6682 | 5 | — | 0110-giac-2.js |
| formUnknown | 6690 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6692 | 9 | — | 0110-giac-2.js |
| formVar | 6702 | 5 | — | 0110-giac-2.js |
| formValue | 6707 | 10 | — | 0110-giac-2.js |
| eqNames | 6718 | 4 | — | 0110-giac-2.js |
| countEq | 6722 | 1 | — | 0110-giac-2.js |
| formProblems | 6724 | 36 | — | 0110-giac-2.js |
| formMissing | 6761 | 9 | — | 0110-giac-2.js |
| openForm | 6771 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6894 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6956 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6980 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7030 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7034 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7069 | 7 | — | 0110-giac-2.js |
| showCellPos | 7076 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7081 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7110 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7120 | 1 | — | 0110-giac-2.js |
| buildEquations | 7121 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7155 | 2 | — | 0110-giac-2.js |
| removeEquation | 7157 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7168 | 6 | — | 0110-giac-2.js |
| eqSide | 7175 | 5 | — | 0110-giac-2.js |
| solveExpr | 7180 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7194 | 4 | — | 0110-giac-2.js |
| closeForm | 7198 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7210 | 4 | — | 0110-giac-2.js |
| focusBox | 7217 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7226 | 11 | — | 0110-giac-2.js |
| formEnter | 7240 | 17 | — | 0110-giac-2.js |
| formChanged | 7257 | 68 | — | 0110-giac-2.js |
| revealResult | 7329 | 14 | — | 0110-giac-2.js |
| formInsert | 7344 | 17 | — | 0110-giac-2.js |
| formCalculate | 7361 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7394 | 8 | — | 0110-giac-2.js |
| formRestore | 7402 | 8 | — | 0110-giac-2.js |
| formRemember | 7411 | 19 | — | 0110-giac-2.js |
| keepDraft | 7433 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7438 | 5 | — | 0110-giac-2.js |
| formStep | 7444 | 14 | — | 0110-giac-2.js |
| formClear | 7458 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7469 | 23 | — | 0110-giac-2.js |
| matrixCells | 7493 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7503 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7516 | 8 | — | 0110-giac-2.js |
| tableIn | 7533 | 18 | — | 0110-giac-2.js |
| splitRow | 7551 | 1 | — | 0110-giac-2.js |
| pasteValue | 7567 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7575 | 10 | — | 0110-giac-2.js |
| pastedValues | 7586 | 7 | — | 0110-giac-2.js |
| pastedCells | 7594 | 8 | — | 0110-giac-2.js |
| pasteText | 7604 | 6 | — | 0110-giac-2.js |
| clipApi | 7613 | 1 | — | 0110-giac-2.js |
| clipShow | 7616 | 4 | — | 0110-giac-2.js |
| clipLook | 7620 | 8 | — | 0110-giac-2.js |
| clipPaste | 7628 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7641 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7710 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7719 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7748 | 27 | — | 0110-giac-2.js |
| parseBlock | 7776 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7790 | 21 | — | 0110-giac-2.js |
| formPaste | 7811 | 28 | — | 0110-giac-2.js |
| splitTop | 7841 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7852 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7895 | 9 | — | 0110-giac-2.js |
| hasX | 7910 | 1 | — | 0110-giac-2.js |
| r6 | 7911 | 1 | — | 0110-giac-2.js |
| eqVars | 7912 | 4 | — | 0110-giac-2.js |
| formGraphable | 7916 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7936 | 12 | — | 0110-giac-2.js |
| around | 7948 | 1 | — | 0110-giac-2.js |
| pairText | 7950 | 1 | — | 0110-giac-2.js |
| formGraph | 7951 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8035 | 11 | — | 0120-giac-3.js |
| plotSystem | 8047 | 15 | — | 0120-giac-3.js |
| matrixRows | 8073 | 15 | — | 0120-giac-3.js |
| graphRoute | 8088 | 39 | — | 0120-giac-3.js |
| graphOf | 8127 | 23 | — | 0120-giac-3.js |
| graphLabel | 8151 | 2 | — | 0120-giac-3.js |
| plottable | 8158 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8167 | 1 | — | 0120-giac-3.js |
| beforeClose | 8169 | 4 | — | 0120-giac-3.js |
| selectBox | 8175 | 17 | — | 0120-giac-3.js |
| firstPart | 8194 | 1 | — | 0120-giac-3.js |
| referenceParts | 8208 | 1 | — | 0120-giac-3.js |
| referenceText | 8209 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8210 | 1 | — | 0120-giac-3.js |
| lineRefs | 8212 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8213 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8240 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8262 | 1 | — | 0120-giac-3.js |
| asValue | 8265 | 1 | — | 0120-giac-3.js |
| refsPut | 8267 | 23 | — | 0120-giac-3.js |
| putAns | 8296 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8307 | 1 | — | 0120-giac-3.js |
| isOwnName | 8318 | 1 | — | 0120-giac-3.js |
| ansApart | 8319 | 1 | — | 0120-giac-3.js |
| ansFixed | 8320 | 12 | — | 0120-giac-3.js |
| ansNot | 8332 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8346 | 1 | — | 0120-giac-3.js |
| hasConstant | 8379 | 4 | — | 0120-giac-3.js |
| rowValue | 8384 | 9 | — | 0120-giac-3.js |
| wrapValue | 8398 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8401 | 7 | — | 0120-giac-3.js |
| roundHowText | 8409 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8415 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8421 | 1 | — | 0120-giac-3.js |
| sureZeros | 8426 | 6 | — | 0120-giac-3.js |
| endsOf | 8433 | 4 | — | 0120-giac-3.js |
| farFrom | 8438 | 8 | — | 0120-giac-3.js |
| halfUlp | 8447 | 1 | — | 0120-giac-3.js |
| keptValue | 8455 | 11 | — | 0120-giac-3.js |
| applyUnc | 8468 | 1 | — | 0120-giac-3.js |
| settlePM | 8473 | 1 | — | 0120-giac-3.js |
| settleUnc | 8478 | 24 | — | 0120-giac-3.js |
| pmRight | 8519 | 1 | — | 0120-giac-3.js |
| lossKind | 8520 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8535 | 1 | — | 0120-giac-3.js |
| lossFound | 8539 | 18 | — | 0120-giac-3.js |
| settleLoss | 8559 | 35 | — | 0120-giac-3.js |
| lossPreview | 8596 | 6 | — | 0120-giac-3.js |
| decParts | 8604 | 1 | — | 0120-giac-3.js |
| sigDigits | 8606 | 1 | — | 0120-giac-3.js |
| roundSig | 8608 | 1 | — | 0120-giac-3.js |
| decAgree | 8610 | 1 | — | 0120-giac-3.js |
| curPrecision | 8612 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8616 | 1 | — | 0120-giac-3.js |
| ansBack | 8632 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8650 | 1 | — | 0120-giac-3.js |
| bigGet | 8656 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8659 | 1 | — | 0120-giac-3.js |
| bigTried | 8660 | 1 | — | 0120-giac-3.js |
| hpGet | 8661 | 1 | — | 0120-giac-3.js |
| selUnc | 8665 | 5 | — | 0120-giac-3.js |
| lineUsable | 8671 | 1 | — | 0120-giac-3.js |
| refApprox | 8673 | 7 | — | 0120-giac-3.js |
| refineRefs | 8684 | 36 | — | 0120-giac-3.js |
| askExact | 8730 | 8 | — | 0120-giac-3.js |
| askValue | 8738 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8754 | 23 | — | 0120-giac-3.js |
| knowSure | 8779 | 26 | — | 0120-giac-3.js |
| sureRefs | 8806 | 6 | — | 0120-giac-3.js |
| lineAgain | 8817 | 1 | — | 0120-giac-3.js |
| ungrouped | 8818 | 1 | — | 0120-giac-3.js |
| bigExact | 8819 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8860 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8872 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8878 | 4 | — | 0120-giac-3.js |
| insertResult | 8883 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8922 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8931 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8933 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8939 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8940 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8948 | 1 | — | 0120-giac-3.js |
| renderHistory | 8956 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8995 | 6 | — | 0120-giac-3.js |
| drawOlder | 9001 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9019 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9023 | 12 | — | 0120-giac-3.js |
| historyItem | 9036 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9099 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9125 | 16 | — | 0120-giac-3.js |
| oneItems | 9148 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9149 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9150 | 11 | — | 0120-giac-3.js |
| oneLines | 9161 | 14 | — | 0120-giac-3.js |
| edgeFade | 9177 | 6 | — | 0120-giac-3.js |
| fadeSel | 9187 | 1 | — | 0120-giac-3.js |
| fadesIn | 9188 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9201 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9214 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9245 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9297 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9298 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9306 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9341 | 1 | — | 0120-giac-3.js |
| historyMenu | 9342 | 93 | — | 0120-giac-3.js |
| functionOfX | 9437 | 8 | — | 0120-giac-3.js |
| outerParens | 9446 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9461 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9520 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9530 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9542 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9557 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9562 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9575 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9577 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9590 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9593 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9614 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9620 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9621 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9628 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9658 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9659 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9663 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9681 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9799 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9847 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10038 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10100 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10135 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10156 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11270 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11284 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11287 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11293 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11294 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11311 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11315 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11316 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11328 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11338 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11400 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11440 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11573 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11615 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11622 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11623 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11635 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11636 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11637 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11638 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11644 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11670 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11684 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11691 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11707 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11776 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11818 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11827 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11836 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11845 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11855 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11871 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11879 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11885 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11901 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11906 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11918 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11919 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11921 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11924 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11930 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11943 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11944 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11946 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11953 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11974 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11985 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11996 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12017 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12027 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12037 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12044 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12052 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12053 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12102 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12106 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12116 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12165 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12183 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12184 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12185 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12186 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12189 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12194 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12201 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12204 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12217 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12219 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12230 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12238 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12266 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12268 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12282 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12298 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12332 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12346 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12353 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12354 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12366 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12371 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12533 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12543 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12561 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12570 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12591 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12597 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12618 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12624 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12634 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12649 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12681 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12686 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12725 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12755 | 4 | — | 0150-a-line-of-the.js |
| layers | 12759 | 17 | — | 0150-a-line-of-the.js |
| panel | 12778 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12823 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12898 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12906 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12923 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12974 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13004 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13031 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13036 | 14 | — | 0160-examples.js |
| runStarter | 13050 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13060 | 1 | — | 0160-examples.js |
| useExample | 13202 | 4 | — | 0160-examples.js |
| openExamples | 13206 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13242 | 8 | — | 0170-catalogs.js |
| readCatalog | 13257 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13323 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13331 | 7 | — | 0170-catalogs.js |
| catName | 13379 | 1 | — | 0170-catalogs.js |
| openCatalog | 13549 | 67 | — | 0170-catalogs.js |
| localName | 13621 | 8 | — | 0170-catalogs.js |
| catalogRow | 13629 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13669 | 6 | — | 0170-catalogs.js |
| argSep | 13677 | 1 | — | 0170-catalogs.js |
| syntaxText | 13678 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13689 | 4 | — | 0170-catalogs.js |
| useItem | 13693 | 5 | — | 0170-catalogs.js |
| unitText | 13736 | 5 | — | 0170-catalogs.js |
| loadSugData | 13741 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13748 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13776 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13792 | 15 | — | 0170-catalogs.js |
| unitsIn | 13809 | 14 | — | 0170-catalogs.js |
| unitNote | 13823 | 1 | — | 0170-catalogs.js |
| conversionChips | 13861 | 13 | — | 0170-catalogs.js |
| nameChips | 13876 | 40 | — | 0170-catalogs.js |
| unitCategory | 13917 | 4 | — | 0170-catalogs.js |
| showSuggest | 13921 | 11 | — | 0170-catalogs.js |
| applySuggest | 13933 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13960 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14002 | 62 | — | 0170-catalogs.js |
| argContext | 14070 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14088 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14125 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14157 | 1 | — | 0180-plot.js |
| topParts | 14159 | 12 | — | 0180-plot.js |
| topEquals | 14172 | 9 | — | 0180-plot.js |
| polarText | 14182 | 1 | — | 0180-plot.js |
| lineItems | 14184 | 28 | — | 0180-plot.js |
| equal2dKey | 14216 | 1 | — | 0180-plot.js |
| equal2dFor | 14217 | 9 | — | 0180-plot.js |
| plotItems | 14226 | 7 | — | 0180-plot.js |
| itemDefines | 14236 | 1 | — | 0180-plot.js |
| boxKind | 14251 | 1 | — | 0180-plot.js |
| tRange | 14253 | 1 | — | 0180-plot.js |
| sampleCurve | 14255 | 28 | — | 0180-plot.js |
| marchCells | 14285 | 48 | — | 0180-plot.js |
| gridAxis | 14333 | 1 | — | 0180-plot.js |
| computeImplicit | 14335 | 50 | — | 0180-plot.js |
| implicitWindow | 14386 | 8 | — | 0180-plot.js |
| shownExpr | 14397 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14409 | 1 | — | 0190-sliders.js |
| fkLetters | 14412 | 4 | — | 0190-sliders.js |
| sliderLetters | 14416 | 10 | — | 0190-sliders.js |
| withSliders | 14427 | 4 | — | 0190-sliders.js |
| sliderOf | 14434 | 9 | — | 0190-sliders.js |
| sliderSet | 14443 | 5 | — | 0190-sliders.js |
| sliderValues | 14448 | 5 | — | 0190-sliders.js |
| sliderShown | 14453 | 1 | — | 0190-sliders.js |
| sliderBox | 14456 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14584 | 22 | — | 0190-sliders.js |
| sliderGif | 14608 | 39 | — | 0190-sliders.js |
| frameWithBand | 14648 | 12 | — | 0190-sliders.js |
| closedCurve | 14662 | 6 | — | 0190-sliders.js |
| selfCrossings | 14674 | 35 | — | 0190-sliders.js |
| crossesItself | 14709 | 40 | — | 0190-sliders.js |
| polarCover | 14758 | 42 | — | 0190-sliders.js |
| overlapShare | 14800 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14840 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14871 | 1 | — | 0190-sliders.js |
| curveValue | 14872 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14893 | 23 | — | 0190-sliders.js |
| computeCurves | 14916 | 12 | — | 0190-sliders.js |
| curvesBox | 14929 | 8 | — | 0190-sliders.js |
| drawCurves | 14937 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14957 | 10 | — | 0190-sliders.js |
| openPlot | 14967 | 213 | — | 0190-sliders.js |
| openPlotWith | 15188 | 30 | — | 0190-sliders.js |
| askEngine | 15223 | 4 | — | 0190-sliders.js |
| askNumber | 15232 | 4 | — | 0190-sliders.js |
| askText | 15238 | 1 | — | 0190-sliders.js |
| withoutC | 15242 | 8 | — | 0190-sliders.js |
| applyPending | 15251 | 45 | — | 0190-sliders.js |
| compute | 15296 | 98 | — | 0190-sliders.js |
| autoView | 15394 | 50 | — | 0190-sliders.js |
| ctlRoom | 15445 | 4 | — | 0190-sliders.js |
| withoutRoom | 15450 | 5 | — | 0190-sliders.js |
| gifRoom | 15456 | 5 | — | 0190-sliders.js |
| niceStep | 15461 | 6 | — | 0190-sliders.js |
| fmt | 15468 | 7 | — | 0190-sliders.js |
| gridValues | 15477 | 8 | — | 0190-sliders.js |
| viewOk | 15486 | 4 | — | 0190-sliders.js |
| draw | 15490 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15601 | 27 | — | 0190-sliders.js |
| shortValue | 15630 | 10 | — | 0190-sliders.js |
| zoom | 15640 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15671 | 134 | — | 0190-sliders.js |
| showPoint | 15805 | 22 | — | 0190-sliders.js |
| setItems | 15828 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15860 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15908 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15909 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15914 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15930 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15934 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15935 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15950 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15979 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15993 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16018 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16080 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16085 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16086 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16088 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16092 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16104 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16118 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16124 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16133 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16159 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16177 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16201 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16213 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16222 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16225 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16227 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16235 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16255 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16278 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16286 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16288 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16302 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16328 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16330 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16336 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16358 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16360 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16380 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16403 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16409 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16416 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16438 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16469 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16475 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16485 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16517 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16537 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16539 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16549 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16567 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16575 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16582 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16599 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16611 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16624 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16626 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16631 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16637 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16638 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16640 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16641 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16648 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16658 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16666 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16718 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16739 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16744 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16752 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16767 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16799 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16868 | 65 | — | 0230-area.js |
| syncAreaBox | 16934 | 8 | — | 0230-area.js |
| setAreaOpen | 16944 | 11 | — | 0230-area.js |
| revToggled | 16957 | 11 | — | 0230-area.js |
| revFailed | 16976 | 6 | — | 0230-area.js |
| revLit | 16982 | 1 | — | 0230-area.js |
| revTo3d | 16983 | 25 | — | 0230-area.js |
| revHint | 17010 | 13 | — | 0230-area.js |
| revReady | 17025 | 7 | — | 0230-area.js |
| buildShapes | 17036 | 27 | — | 0230-area.js |
| buildShapes2d | 17063 | 1 | — | 0230-area.js |
| drawShape2d | 17066 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17078 | 23 | — | 0230-area.js |
| areaG | 17101 | 1 | — | 0230-area.js |
| areaTyped | 17105 | 1 | — | 0230-area.js |
| areaPairChanged | 17106 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17178 | 16 | — | 0230-area.js |
| findCrossings | 17198 | 44 | — | 0230-area.js |
| crossingsOver | 17245 | 12 | — | 0230-area.js |
| short | 17258 | 1 | — | 0230-area.js |
| splitRoots | 17260 | 8 | — | 0230-area.js |
| computeArea | 17271 | 12 | — | 0230-area.js |
| areaNotDrawn | 17284 | 10 | — | 0230-area.js |
| areaKey | 17295 | 4 | — | 0230-area.js |
| showAreaMode | 17299 | 7 | — | 0230-area.js |
| setAreaMode | 17306 | 11 | — | 0230-area.js |
| revealArea | 17318 | 9 | — | 0230-area.js |
| computeAreaOnly | 17328 | 95 | — | 0230-area.js |
| seriesY | 17425 | 11 | — | 0230-area.js |
| drawArea | 17436 | 88 | — | 0230-area.js |
| fmtK | 17525 | 5 | — | 0230-area.js |
| revState | 17531 | 4 | — | 0230-area.js |
| revUndoable | 17535 | 12 | — | 0230-area.js |
| revRestore | 17547 | 7 | — | 0230-area.js |
| revOpen | 17555 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17574 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17575 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17577 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17582 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17594 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17597 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17610 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17625 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17674 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17681 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17688 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17699 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17722 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17743 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17757 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17767 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17771 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17826 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17828 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17974 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18001 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18092 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18238 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18270 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18283 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18299 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18300 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18302 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18314 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18327 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18334 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18338 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18349 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18555 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18572 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18738 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18756 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18759 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18783 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18803 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18810 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18835 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18848 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18914 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19027 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19062 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19075 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19105 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19127 | 1 | — | 0260-volume.js |
| shapeTo3d | 19129 | 7 | — | 0260-volume.js |
| buildVolume3d | 19136 | 146 | — | 0260-volume.js |
| volumeAuto | 19284 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19296 | 7 | — | 0260-volume.js |
| drawSphere | 19305 | 26 | — | 0260-volume.js |
| clearVolume | 19332 | 8 | — | 0260-volume.js |
| setVolumeShade | 19342 | 15 | — | 0260-volume.js |
| solidNow | 19365 | 7 | — | 0260-volume.js |
| showSolidValues | 19372 | 17 | — | 0260-volume.js |
| solidRefresh | 19390 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19395 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19402 | 30 | — | 0260-volume.js |
| volumeSetup | 19433 | 10 | — | 0260-volume.js |
| realRegion | 19453 | 10 | — | 0260-volume.js |
| findRealRegion | 19463 | 58 | — | 0260-volume.js |
| signChanges | 19522 | 9 | — | 0260-volume.js |
| polar | 19531 | 1 | — | 0260-volume.js |
| regionExpr | 19534 | 6 | — | 0260-volume.js |
| regionNumeric | 19542 | 10 | — | 0260-volume.js |
| regionDigits | 19553 | 1 | — | 0260-volume.js |
| regionExact | 19559 | 1 | — | 0260-volume.js |
| regionIntegral | 19562 | 8 | — | 0260-volume.js |
| aboutValue | 19571 | 1 | — | 0260-volume.js |
| computeVolume | 19574 | 32 | — | 0260-volume.js |
| encOffer | 19609 | 9 | — | 0260-volume.js |
| computeSurface | 19620 | 71 | — | 0260-volume.js |
| encD | 19714 | 1 | — | 0260-volume.js |
| encGrid | 19716 | 5 | — | 0260-volume.js |
| encParts | 19722 | 22 | — | 0260-volume.js |
| encEdge | 19746 | 14 | — | 0260-volume.js |
| nearSimples | 19761 | 12 | — | 0260-volume.js |
| nearSimple | 19773 | 1 | — | 0260-volume.js |
| shiftSq | 19775 | 1 | — | 0260-volume.js |
| encValues | 19777 | 1 | — | 0260-volume.js |
| encRound | 19779 | 39 | — | 0260-volume.js |
| encRect | 19820 | 33 | — | 0260-volume.js |
| encSum | 19855 | 28 | — | 0260-volume.js |
| encNumeric | 19885 | 6 | — | 0260-volume.js |
| encText | 19892 | 12 | — | 0260-volume.js |
| encExpr | 19906 | 13 | — | 0260-volume.js |
| encIntegral | 19921 | 20 | — | 0260-volume.js |
| encRegion | 19944 | 34 | — | 0260-volume.js |
| computeEnclosed | 19979 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20069 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20070 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20083 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20095 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20116 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20118 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20218 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20291 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20308 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20308 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20310 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20318 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20333 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20341 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20347 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20382 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20392 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20404 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20488 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20494 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20503 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20582 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20584 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20593 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20618 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20649 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20715 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20735 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20748 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20759 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20760 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20766 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20824 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20825 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20825 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20826 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20827 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20828 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20829 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20866 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20880 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20881 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20887 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20911 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20920 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20955 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20962 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20965 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20972 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20990 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20997 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21025 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21031 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21032 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21222 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21235 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21285 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21293 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21309 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21343 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21361 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21362 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21369 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21375 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21387 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21392 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21407 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21426 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21447 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21497 | 10 | — | 0290-3d-plot-1.js |
| labText | 21508 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21511 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21512 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21523 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21538 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21543 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21562 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21577 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21606 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21608 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21610 | 1 | — | 0290-3d-plot-1.js |
| digits | 21612 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21622 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21626 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21633 | 29 | — | 0290-3d-plot-1.js |
| digText | 21663 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21672 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21674 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21676 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21680 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21692 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21772 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21781 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21797 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21804 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21977 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22004 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22033 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22054 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22066 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22079 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22092 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22150 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22153 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22182 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22260 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22291 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22332 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22377 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22384 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22390 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22399 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22404 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22410 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22411 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22412 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22416 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22417 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22418 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22426 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22478 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22502 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22559 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22589 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22622 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22646 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22653 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22712 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22719 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22930 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22949 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22992 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22995 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22996 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22998 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23002 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23008 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23123 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23172 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23192 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23327 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23340 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23397 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23518 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23683 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23726 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23927 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23948 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23950 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23961 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23980 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24011 | 1 | — | 0310-3d-plot-3.js |
| pp | 24013 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24016 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24023 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24033 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24040 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24078 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24118 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24126 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24133 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24163 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24165 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24172 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24189 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24203 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24278 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24393 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24463 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24492 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24545 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24570 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24629 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24641 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24893 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24897 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25684 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25697 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25718 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25749 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25969 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25970 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25972 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25981 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25982 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25984 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25987 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25988 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25994 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26005 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26006 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26019 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26052 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26066 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26086 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26109 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26133 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26153 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26170 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26175 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26181 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26195 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26196 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26213 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26239 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26253 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26277 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26290 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26317 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26861 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26867 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26871 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26872 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26873 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26879 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26898 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26956 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26960 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26966 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26974 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26987 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27192 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27249 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27252 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27255 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27256 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27257 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27283 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27290 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27302 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27311 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27331 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27354 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27360 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27364 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27383 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27421 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27465 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27499 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27501 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27502 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27508 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27510 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27522 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27535 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27547 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27558 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27577 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27590 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27612 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27619 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27631 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27636 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27681 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27709 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27724 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27772 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28020 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28045 | 14 | — | 0380-user-definitions.js |
| noteNames | 28060 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28079 | 8 | — | 0380-user-definitions.js |
| noArgument | 28088 | 1 | — | 0380-user-definitions.js |
| savedForm | 28090 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28095 | 30 | — | 0380-user-definitions.js |
| renameDef | 28129 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28140 | 5 | — | 0380-user-definitions.js |
| defsNow | 28178 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28184 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28200 | 1 | — | 0380-user-definitions.js |
| openDefs | 28201 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28356 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28364 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28383 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28411 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28421 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28422 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28431 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28442 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28452 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28496 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28517 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28529 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28542 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28555 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28556 | 28 | — | 0400-history-search-selection.js |
| selKey | 28589 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28590 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28614 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28639 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28647 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28676 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28683 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28697 | 15 | — | 0400-history-search-selection.js |
| selMore | 28712 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28785 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28790 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28802 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28803 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28819 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28828 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28858 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28872 | 7 | — | 0410-memory-keys.js |
| showMemory | 28879 | 11 | — | 0410-memory-keys.js |
| memOp | 28896 | 19 | memory | 0410-memory-keys.js |
| unitNow | 28916 | 1 | — | 0410-memory-keys.js |
| memRecall | 28925 | 3 | — | 0410-memory-keys.js |
| memAdd | 28930 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_232 | 29001 | 10 | — | 0420-what-is-new.js |
| NEWS_231 | 29011 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 29025 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29042 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29047 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29064 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29074 | 5 | — | 0420-what-is-new.js |
| CARDS | 29081 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29090 | 5 | — | 0420-what-is-new.js |
| closeNews | 29097 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29098 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29142 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29165 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29166 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29169 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29180 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29182 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29210 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29216 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29225 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29230 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29239 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29289 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29291 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29307 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29317 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29327 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29335 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29337 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29358 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29380 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29398 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29407 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29424 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29427 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29433 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29442 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29452 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29463 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29488 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29492 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29499 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29520 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29521 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29535 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29541 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29547 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29562 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29666 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29673 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29701 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29707 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29716 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29723 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29730 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29736 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29741 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29746 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29747 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29748 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29757 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29762 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29773 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29780 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29804 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29807 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29824 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29855 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29865 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29870 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29873 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29876 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29880 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29891 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29910 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30132 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30149 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30151 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30159 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30163 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30170 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30179 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30186 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30193 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30216 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30217 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30221 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30233 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30247 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30309 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30342 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30429 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30442 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30479 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30481 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30483 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30486 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30493 | 1 | — | 0440-everyday-calculations.js |
| grown | 30496 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30498 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30577 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30579 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30618 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30625 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30627 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30628 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30630 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30630 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30632 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30634 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30637 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30641 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30641 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30643 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30644 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30645 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30647 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30649 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30662 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30666 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30667 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30671 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30730 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30740 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30750 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30848 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30922 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30971 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31048 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31092 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31102 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31162 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31169 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31171 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31191 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31192 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31193 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31195 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31198 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31199 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31245 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31260 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31264 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31270 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31276 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31323 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31339 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31341 | 5 | — | 0460-statistics-1.js |
| statNum | 31347 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31362 | 5 | — | 0460-statistics-1.js |
| statVal | 31371 | 4 | — | 0460-statistics-1.js |
| statPlain | 31383 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31394 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31406 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31418 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31431 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31438 | 4 | — | 0460-statistics-1.js |
| statMedian | 31448 | 1 | — | 0460-statistics-1.js |
| statSum | 31452 | 5 | — | 0460-statistics-1.js |
| statOne | 31458 | 17 | — | 0460-statistics-1.js |
| allSame | 31478 | 1 | — | 0460-statistics-1.js |
| statLine | 31481 | 17 | — | 0460-statistics-1.js |
| statR2 | 31500 | 10 | — | 0460-statistics-1.js |
| statModels | 31511 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31628 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31642 | 1 | — | 0460-statistics-1.js |
| notePut | 31643 | 1 | — | 0460-statistics-1.js |
| noteSum | 31644 | 1 | — | 0460-statistics-1.js |
| cellPut | 31647 | 1 | — | 0460-statistics-1.js |
| cellSum | 31648 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31649 | 21 | — | 0460-statistics-1.js |
| slipKey | 31698 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31700 | 155 | — | 0460-statistics-1.js |
| importDecode | 31872 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31890 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31911 | 7 | — | 0460-statistics-1.js |
| importParse | 31919 | 33 | — | 0460-statistics-1.js |
| importFailText | 31952 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31966 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31981 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32057 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32081 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32087 | 2 | — | 0460-statistics-1.js |
| noteWord | 32091 | 1 | — | 0460-statistics-1.js |
| noteUses | 32093 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32107 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32797 | 9 | — | 0470-statistics-2.js |
| DISTS | 32807 | 7 | — | 0470-statistics-2.js |
| distCheck | 32816 | 7 | — | 0470-statistics-2.js |
| distPdf | 32824 | 14 | — | 0470-statistics-2.js |
| distMoments | 32859 | 7 | — | 0470-statistics-2.js |
| distRange | 32866 | 8 | — | 0470-statistics-2.js |
| distExpr | 32880 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32895 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32915 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32958 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32986 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33002 | 8 | — | 0470-statistics-2.js |
| tickNum | 33010 | 1 | — | 0470-statistics-2.js |
| binStep | 33014 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33025 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33027 | 1 | — | 0470-statistics-2.js |
| statsNow | 33033 | 1 | — | 0470-statistics-2.js |
| statsWith | 33040 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33052 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33075 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33089 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33843 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33849 | 5 | — | 0470-statistics-2.js |
| unitKind | 33867 | 1 | — | 0470-statistics-2.js |
| convUnits | 33870 | 1 | — | 0470-statistics-2.js |
| unitShort | 33872 | 1 | — | 0470-statistics-2.js |
| unitName | 33874 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33876 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33877 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33879 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33881 | 4 | — | 0470-statistics-2.js |
| plainText | 33891 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33893 | 6 | — | 0470-statistics-2.js |
| currencySign | 33900 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33907 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33913 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33915 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33918 | 1 | — | 0470-statistics-2.js |
| unitParts | 33920 | 13 | — | 0470-statistics-2.js |
| unitWords | 33934 | 1 | — | 0470-statistics-2.js |
| unitFind | 33936 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33958 | 33 | — | 0470-statistics-2.js |
| openConverter | 33993 | 5 | — | 0470-statistics-2.js |
| convertPane | 34005 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34012 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34474 | 6 | — | 0480-tools-1.js |
| toolTexts | 34485 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34498 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34507 | 4 | — | 0480-tools-1.js |
| toolMoment | 34516 | 1 | — | 0480-tools-1.js |
| toolCopy | 34517 | 1 | — | 0480-tools-1.js |
| toolKeep | 34518 | 1 | — | 0480-tools-1.js |
| toolMemo | 34520 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34521 | 1 | — | 0480-tools-1.js |
| itApi | 34522 | 8 | — | 0480-tools-1.js |
| loadCAD | 34531 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34537 | 4 | — | 0480-tools-1.js |
| cadApi | 34541 | 12 | — | 0480-tools-1.js |
| openCAD | 34553 | 4 | — | 0480-tools-1.js |
| pickCad | 34559 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34584 | 8 | — | 0480-tools-1.js |
| cadArrived | 34592 | 26 | — | 0480-tools-1.js |
| loadAR | 34619 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34622 | 4 | — | 0480-tools-1.js |
| arApi | 34628 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34635 | 3 | — | 0480-tools-1.js |
| loadTech | 34641 | 4 | — | 0480-tools-1.js |
| jsonOf | 34645 | 1 | — | 0480-tools-1.js |
| techApi | 34646 | 23 | — | 0480-tools-1.js |
| openTech | 34669 | 3 | — | 0480-tools-1.js |
| openToolLine | 34673 | 1 | — | 0480-tools-1.js |
| itKindOf | 34678 | 17 | — | 0480-tools-1.js |
| itWork | 34695 | 4 | — | 0480-tools-1.js |
| itPreview | 34700 | 8 | — | 0480-tools-1.js |
| itCommit | 34709 | 13 | — | 0480-tools-1.js |
| updateItBand | 34725 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34741 | 3 | — | 0480-tools-1.js |
| useTool | 34744 | 11 | — | 0480-tools-1.js |
| toolRow | 34755 | 5 | — | 0480-tools-1.js |
| openTools | 34761 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34829 | 2 | — | 0480-tools-1.js |
| PV | 34832 | 23 | — | 0480-tools-1.js |
| PHYS | 34857 | 146 | — | 0480-tools-1.js |
| typedSig | 35005 | 8 | — | 0480-tools-1.js |
| sigRound | 35017 | 17 | — | 0480-tools-1.js |
| unitShow | 35035 | 1 | — | 0480-tools-1.js |
| supNum | 35036 | 1 | — | 0480-tools-1.js |
| unitDim | 35039 | 8 | — | 0480-tools-1.js |
| closedExpr | 35050 | 1 | — | 0480-tools-1.js |
| physValue | 35051 | 16 | — | 0480-tools-1.js |
| physParse | 35068 | 6 | — | 0480-tools-1.js |
| physAsk | 35087 | 1 | — | 0480-tools-1.js |
| physGate | 35089 | 21 | — | 0480-tools-1.js |
| physSolve | 35110 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35162 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35359 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35360 | 1 | — | 0480-tools-1.js |
| prRng | 35363 | 5 | — | 0480-tools-1.js |
| prGcd | 35368 | 1 | — | 0480-tools-1.js |
| prQ | 35369 | 1 | — | 0480-tools-1.js |
| prQtext | 35370 | 1 | — | 0480-tools-1.js |
| prPoly | 35373 | 9 | — | 0480-tools-1.js |
| prMake | 35383 | 75 | — | 0480-tools-1.js |
| prSteps | 35459 | 1 | — | 0480-tools-1.js |
| prAsk | 35460 | 6 | — | 0480-tools-1.js |
| prAnswer | 35467 | 8 | — | 0480-tools-1.js |
| prParts | 35476 | 7 | — | 0480-tools-1.js |
| prJudge | 35484 | 23 | — | 0480-tools-1.js |
| prHint | 35508 | 11 | — | 0480-tools-1.js |
| prRedo | 35519 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35520 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35521 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35525 | 2 | — | 0480-tools-1.js |
| prIsIT | 35527 | 1 | — | 0480-tools-1.js |
| prSub | 35528 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35529 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35530 | 76 | — | 0480-tools-1.js |
| prAskIT | 35606 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35632 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35644 | 18 | — | 0480-tools-1.js |
| prHintIT | 35663 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35691 | 32 | — | 0480-tools-1.js |
| itGoName | 35839 | 6 | — | 0490-tools-2.js |
| itGo | 35845 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35850 | 23 | — | 0490-tools-2.js |
| openITIndex | 35873 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35887 | 13 | — | 0490-tools-2.js |
| prPrint | 35900 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35910 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36020 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36104 | 1 | — | 0490-tools-2.js |
| cardOf | 36113 | 1 | — | 0490-tools-2.js |
| levelName | 36114 | 1 | — | 0490-tools-2.js |
| openLearn | 36115 | 31 | — | 0490-tools-2.js |
| cardGraph | 36147 | 37 | — | 0490-tools-2.js |
| cardExample | 36188 | 18 | — | 0490-tools-2.js |
| cardSection | 36206 | 1 | — | 0490-tools-2.js |
| symLearned | 36223 | 1 | — | 0490-tools-2.js |
| symDictInto | 36224 | 25 | — | 0490-tools-2.js |
| symExample | 36253 | 7 | — | 0490-tools-2.js |
| symSlider | 36261 | 28 | — | 0490-tools-2.js |
| openSymCard | 36290 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36317 | 33 | — | 0490-tools-2.js |
| openCard | 36351 | 34 | — | 0490-tools-2.js |
| autoArgs | 36386 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36387 | 27 | — | 0490-tools-2.js |
| keyWhere | 36418 | 8 | — | 0490-tools-2.js |
| howShown | 36426 | 1 | — | 0490-tools-2.js |
| howGo | 36427 | 1 | — | 0490-tools-2.js |
| howRow | 36428 | 9 | — | 0490-tools-2.js |
| cardForLine | 36438 | 24 | — | 0490-tools-2.js |
| cardKeys | 36463 | 1 | — | 0490-tools-2.js |
| cardHow | 36468 | 7 | — | 0490-tools-2.js |
| lsE | 36476 | 1 | — | 0490-tools-2.js |
| lsS | 36477 | 1 | — | 0490-tools-2.js |
| ownText | 36479 | 1 | — | 0490-tools-2.js |
| lessonFill | 36490 | 10 | — | 0490-tools-2.js |
| prHow | 36502 | 1 | — | 0490-tools-2.js |
| unitSheet | 36505 | 10 | — | 0490-tools-2.js |
| newestLine | 36518 | 1 | — | 0490-tools-2.js |
| openToolId | 36519 | 1 | — | 0490-tools-2.js |
| open3dTry | 36527 | 7 | — | 0490-tools-2.js |
| needLine | 36534 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36535 | 36 | — | 0490-tools-2.js |
| openAppCard | 36571 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36590 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36595 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36603 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36615 | 8 | — | 0500-lists.js |
| openLists | 36623 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36647 | 2 | — | 0510-result-actions.js |
| copyActs | 36649 | 1 | — | 0510-result-actions.js |
| valueSheet | 36650 | 6 | — | 0510-result-actions.js |
| resultSheet | 36664 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36677 | 7 | — | 0510-result-actions.js |
| keepResult | 36692 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36702 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36878 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37086 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37128 | 1 | — | 0520-settings.js |
| updateChips | 37129 | 12 | — | 0520-settings.js |
| fitBar | 37149 | 6 | — | 0520-settings.js |
| fitEntry | 37174 | 28 | — | 0520-settings.js |
| fieldInSight | 37204 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37214 | 10 | — | 0520-settings.js |
| precisionOther | 37225 | 6 | — | 0520-settings.js |
| cycle | 37231 | 7 | — | 0520-settings.js |
| quickNow | 37242 | 1 | — | 0520-settings.js |
| quickSheet | 37243 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37265 | 6 | — | 0520-settings.js |
| saveSettings | 37276 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37294 | 5 | — | 0530-about.js |
| shareApp | 37300 | 6 | — | 0530-about.js |
| sendFeedback | 37308 | 9 | — | 0530-about.js |
| openAbout | 37317 | 53 | — | 0530-about.js |
| loadLicenses | 37371 | 10 | — | 0530-about.js |
| openLicenses | 37381 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37410 | 1 | — | 0540-pro.js |
| proPrompt | 37416 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37453 | 5 | — | 0540-pro.js |
| openTerms | 37461 | 1 | — | 0540-pro.js |
| cautionLine | 37467 | 4 | — | 0540-pro.js |
| joinSentences | 37472 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37477 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37489 | 1 | — | 0540-pro.js |
| PRO_LINE | 37491 | 24 | — | 0540-pro.js |
| PRO_INFO | 37516 | 32 | — | 0540-pro.js |
| proFeatures | 37552 | 7 | — | 0540-pro.js |
| proIco | 37582 | 6 | — | 0540-pro.js |
| freeFeatures | 37589 | 6 | — | 0540-pro.js |
| openPro | 37595 | 7 | — | 0540-pro.js |
| proStrip | 37606 | 18 | — | 0540-pro.js |
| fillPro | 37624 | 78 | — | 0540-pro.js |
| buyPro | 37702 | 4 | — | 0540-pro.js |
| restorePro | 37706 | 5 | — | 0540-pro.js |
| proChanged | 37712 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37728 | 30 | — | 0550-export.js |
| plainNumber | 37763 | 4 | — | 0550-export.js |
| clearHistImport | 37775 | 4 | histImport | 0550-export.js |
| importHistory | 37779 | 6 | histImport | 0550-export.js |
| csvContext | 37800 | 6 | — | 0550-export.js |
| readContext | 37806 | 13 | — | 0550-export.js |
| mapSnapshot | 37819 | 1 | — | 0550-export.js |
| fitFormOk | 37824 | 1 | — | 0550-export.js |
| histArith | 37825 | 1 | — | 0550-export.js |
| histValueOk | 37826 | 1 | — | 0550-export.js |
| saysExact | 37829 | 1 | — | 0550-export.js |
| keptValueOk | 37830 | 1 | — | 0550-export.js |
| histDec | 37838 | 1 | — | 0550-export.js |
| histKindCell | 37846 | 1 | — | 0550-export.js |
| histValueCell | 37854 | 1 | — | 0550-export.js |
| histSolFits | 37857 | 9 | — | 0550-export.js |
| histValueFits | 37869 | 21 | — | 0550-export.js |
| histToolFromFile | 37894 | 15 | — | 0550-export.js |
| exprForm | 37913 | 1 | — | 0550-export.js |
| histKeyExpr | 37914 | 1 | — | 0550-export.js |
| histFromComma | 37916 | 7 | — | 0550-export.js |
| histFromFile | 37927 | 6 | — | 0550-export.js |
| histExprFromFile | 37936 | 4 | — | 0550-export.js |
| histMinute | 37942 | 1 | — | 0550-export.js |
| histFileSame | 37955 | 23 | — | 0550-export.js |
| histAnswerKey | 37981 | 6 | — | 0550-export.js |
| histSameLine | 37990 | 2 | — | 0550-export.js |
| renumberRead | 37996 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38011 | 6 | — | 0550-export.js |
| parseHistoryFile | 38018 | 98 | — | 0550-export.js |
| histCsvKey | 38141 | 1 | — | 0550-export.js |
| readHistoryFile | 38150 | 85 | histPinned | 0550-export.js |
| historyFileText | 38239 | 1 | — | 0550-export.js |
| exportHistory | 38242 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38266 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38271 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38279 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38289 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38295 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38304 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38322 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38352 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38375 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38387 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38398 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38436 | 7 | — | 0570-back-pause.js |
| resetKeys | 38447 | 5 | — | 0570-back-pause.js |
| resetSheet | 38452 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38477 | 12 | — | 0570-back-pause.js |
| undoReady | 38491 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38495 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38497 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38500 | 7 | — | 0570-back-pause.js |
| resetAll | 38507 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38537 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38546 | 23 | — | 0570-back-pause.js |
| defsOf | 38569 | 1 | — | 0570-back-pause.js |
| namesGone | 38571 | 10 | — | 0570-back-pause.js |
| putBackLater | 38584 | 7 | — | 0570-back-pause.js |
| lostSheet | 38593 | 10 | — | 0570-back-pause.js |
| resetUndo | 38603 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38664 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38673 | 4 | — | 0570-back-pause.js |
| plainObj | 38677 | 1 | — | 0570-back-pause.js |
| keptInner | 38679 | 1 | — | 0570-back-pause.js |
| nameOk | 38681 | 1 | — | 0570-back-pause.js |
| textOk | 38682 | 1 | — | 0570-back-pause.js |
| defVarOk | 38683 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38684 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38687 | 2 | — | 0570-back-pause.js |
| backupValue | 38690 | 57 | — | 0570-back-pause.js |
| backupCheck | 38750 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38799 | 4 | — | 0570-back-pause.js |
| utf8Size | 38824 | 10 | — | 0570-back-pause.js |
| megabytes | 38834 | 1 | — | 0570-back-pause.js |
| groupedInt | 38835 | 1 | — | 0570-back-pause.js |
| backupOver | 38837 | 35 | — | 0570-back-pause.js |
| backupData | 38873 | 24 | — | 0570-back-pause.js |
| backupExport | 38897 | 31 | — | 0570-back-pause.js |
| backupSaved | 38929 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38943 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38961 | 13 | — | 0570-back-pause.js |
| backupArrived | 38975 | 7 | — | 0570-back-pause.js |
| backupSheet | 38983 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39013 | 1 | — | 0570-back-pause.js |
| defineEach | 39015 | 13 | — | 0570-back-pause.js |
| backupApply | 39028 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39079 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39080 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39113 | 3 | — | 0580-boot.js |
| activeSkin | 39116 | 1 | — | 0580-boot.js |
| skinFace | 39118 | 6 | — | 0580-boot.js |
| openSettingAt | 39125 | 8 | — | 0580-boot.js |
| openThemes | 39134 | 5 | — | 0580-boot.js |
| closeSkinTip | 39144 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39145 | 21 | skinTip | 0580-boot.js |
| tellBars | 39169 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39179 | 7 | — | 0580-boot.js |
| addKeyHint | 39187 | 4 | — | 0580-boot.js |
| syncKeyHints | 39191 | 6 | — | 0580-boot.js |
| fitKeyHints | 39199 | 13 | — | 0580-boot.js |
| applyTheme | 39213 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39244 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39269 | 19 | — | 0580-boot.js |
| chooseLanguage | 39291 | 5 | — | 0580-boot.js |
| langAutoLabel | 39297 | 5 | — | 0580-boot.js |
| langAutoNote | 39302 | 1 | — | 0580-boot.js |
| setLanguage | 39303 | 25 | — | 0580-boot.js |
| laterScript | 39356 | 22 | — | 0580-boot.js |
| holdTaps | 39380 | 18 | — | 0580-boot.js |
| readKatex | 39399 | 19 | — | 0580-boot.js |
| afterStart | 39419 | 1 | — | 0580-boot.js |
| boot | 39420 | 33 | — | 0580-boot.js |
| startEngine | 39455 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39457 | 45 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39502 | 7 | — | 0580-boot.js |
