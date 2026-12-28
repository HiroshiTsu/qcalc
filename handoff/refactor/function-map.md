# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,528、ページの関数の一番上の関数 1,815、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24892 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33083 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32101 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26312 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5859 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34006 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24636 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27767 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29904 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14962 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36872 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18344 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26982 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23721 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9842 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21027 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35156 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22714 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21799 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18567 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12366 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23513 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31694 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28196 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19131 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34851 | 146 | tools | 0480-tools-1.js |
| revShells | 17823 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18087 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5155 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15666 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12536 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1923 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2918 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1744 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11584 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1930 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2423 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28377 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 8954 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2885 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28490 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31973 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1927 | 60 | 2 | keepLine, releaseKept |
| histSel | 1904 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1932 | 8 | 2 | liveCell, liveCellOff |
| page | 2214 | 8 | 2 | setPage, settingsChanged |
| sugData | 13704 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1906 | 5 | 2 | memAdd, memOp |
| backupTip | 39072 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1904 | 4 | 2 | closeNews, showNews |
| fromBand | 1933 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5781 | 4 | 2 | commit, commitWork |
| stopping | 5781 | 4 | 2 | commit, commitWork |
| ansLater | 581 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39137 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1904 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1932 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2003 | 2 | 2 | autoFold, foldKeys |
| refitT | 895 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 981 | 1 | 2 | openSettings, saveSettings |
| livePending | 1931 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3688 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5781 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13025 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13704 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37766 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38380 | 1 | 2 | fileSaved, saveText |
| S | 944 | 81 | 1 | openSettings |
| NF | 1013 | 46 | 1 | applyNumFmt |
| commaMode | 1013 | 30 | 1 | applyNumFmt |
| engineReady | 3688 | 13 | 1 | tryEngine |
| ansNos | 1762 | 10 | 1 | setAnsNos |
| PRO | 1302 | 6 | 1 | proChanged |
| dualKeys | 2423 | 6 | 1 | applyDualKeys |
| keysFolded | 2467 | 6 | 1 | foldKeys |
| rpnKeys | 2378 | 5 | 1 | buildKeypad |
| histTouching | 1946 | 4 | 1 | histTouchEnd |
| digitsSeen | 29320 | 4 | 1 | digitsMark |
| histReveal | 1936 | 3 | 1 | revealHistLine |
| pinch | 2063 | 3 | 1 | bindPinch |
| engineName | 37278 | 3 | 1 | tryEngine |
| ansFromPage | 591 | 2 | 1 | setAnsFromPage |
| liveRes | 1931 | 2 | 1 | showPreview |
| progEl | 2595 | 2 | 1 | progBand |
| rpnEl | 2795 | 2 | 1 | rpnPaint |
| previewTimer | 3688 | 2 | 1 | exprChanged |
| busyTimer | 5781 | 2 | 1 | commitWork |
| flashTimer | 6152 | 2 | 1 | flashRecorded |
| iRad | 16077 | 2 | 1 | computeCurveSolid |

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
| givenExpr | 3613 | 43 | — | 0090-elements-2.js |
| stopped | 3657 | 1 | — | 0090-elements-2.js |
| partOnly | 3659 | 14 | — | 0090-elements-2.js |
| leftOver | 3674 | 4 | — | 0090-elements-2.js |
| normalizeField | 3678 | 7 | — | 0090-elements-2.js |
| noteField | 3695 | 9 | — | 0090-elements-2.js |
| stepField | 3704 | 13 | — | 0090-elements-2.js |
| syncTyping | 3719 | 1 | — | 0090-elements-2.js |
| exprChanged | 3720 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3741 | 1 | — | 0090-elements-2.js |
| asRead | 3742 | 1 | — | 0090-elements-2.js |
| treeProblem | 3750 | 26 | — | 0090-elements-2.js |
| isOpen | 3777 | 1 | — | 0090-elements-2.js |
| updateMathView | 3781 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3814 | 9 | — | 0090-elements-2.js |
| mathMarks | 3826 | 9 | — | 0090-elements-2.js |
| naturalSource | 3841 | 8 | — | 0090-elements-2.js |
| revealAt | 3849 | 10 | — | 0090-elements-2.js |
| revealIn | 3860 | 5 | — | 0090-elements-2.js |
| inputNotes | 3911 | 72 | — | 0090-elements-2.js |
| withNotes | 3985 | 10 | — | 0090-elements-2.js |
| previewFor | 3997 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4022 | 9 | — | 0090-elements-2.js |
| previewRefs | 4034 | 9 | — | 0090-elements-2.js |
| stopPreview | 4045 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4046 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4085 | 17 | — | 0090-elements-2.js |
| resultOf | 4104 | 1 | — | 0090-elements-2.js |
| shownText | 4105 | 6 | — | 0090-elements-2.js |
| displayResult | 4111 | 7 | — | 0090-elements-2.js |
| typedAgain | 4122 | 5 | — | 0090-elements-2.js |
| copyResultText | 4127 | 5 | — | 0090-elements-2.js |
| latexOf | 4135 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4169 | 20 | — | 0090-elements-2.js |
| ungroupText | 4191 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4197 | 4 | — | 0090-elements-2.js |
| resultText | 4201 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4212 | 40 | — | 0090-elements-2.js |
| supText | 4265 | 1 | — | 0090-elements-2.js |
| topApprox | 4267 | 13 | — | 0090-elements-2.js |
| answerWords | 4283 | 6 | — | 0090-elements-2.js |
| resultLines | 4290 | 7 | — | 0090-elements-2.js |
| hasUnits | 4298 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4306 | 7 | — | 0090-elements-2.js |
| numberNodes | 4316 | 41 | — | 0090-elements-2.js |
| plainInto | 4358 | 14 | — | 0090-elements-2.js |
| groupText | 4378 | 14 | — | 0090-elements-2.js |
| mathWords | 4396 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4460 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4491 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4528 | 7 | — | 0090-elements-2.js |
| showResult | 4535 | 20 | — | 0090-elements-2.js |
| showReply | 4555 | 1 | — | 0090-elements-2.js |
| fitLines | 4558 | 34 | — | 0090-elements-2.js |
| isMathWord | 4595 | 1 | — | 0090-elements-2.js |
| mathResult | 4598 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4812 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4813 | 6 | — | 0090-elements-2.js |
| argName | 4899 | 8 | — | 0090-elements-2.js |
| argNames | 4907 | 1 | — | 0090-elements-2.js |
| kindText | 4908 | 7 | — | 0090-elements-2.js |
| localMessage | 4917 | 16 | — | 0090-elements-2.js |
| sayable | 4941 | 1 | — | 0090-elements-2.js |
| POLE | 4942 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4943 | 1 | — | 0090-elements-2.js |
| typedCall | 4945 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4949 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4960 | 1 | — | 0100-giac-1.js |
| casKind | 4964 | 4 | — | 0100-giac-1.js |
| lateReply | 4968 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4970 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4983 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4984 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4994 | 7 | — | 0100-giac-1.js |
| casHint | 5002 | 13 | — | 0100-giac-1.js |
| casLoad | 5018 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5022 | 9 | — | 0100-giac-1.js |
| casFailText | 5033 | 1 | — | 0100-giac-1.js |
| casPlain | 5040 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5041 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5046 | 6 | — | 0100-giac-1.js |
| casChecks | 5055 | 1 | — | 0100-giac-1.js |
| casSame | 5056 | 1 | — | 0100-giac-1.js |
| casClose | 5056 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5057 | 1 | — | 0100-giac-1.js |
| casCheck | 5057 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5064 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5094 | 21 | — | 0100-giac-1.js |
| casAngled | 5120 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5126 | 16 | — | 0100-giac-1.js |
| casSigned | 5145 | 9 | — | 0100-giac-1.js |
| casTry | 5155 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5303 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5326 | 65 | — | 0100-giac-1.js |
| whyNone | 5392 | 6 | — | 0100-giac-1.js |
| topArgs | 5399 | 10 | — | 0100-giac-1.js |
| orderNote | 5411 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5414 | 1 | — | 0100-giac-1.js |
| engineForm | 5415 | 1 | — | 0100-giac-1.js |
| exactAgain | 5426 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5437 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5475 | 15 | — | 0100-giac-1.js |
| quantityName | 5490 | 1 | — | 0100-giac-1.js |
| dimText | 5492 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5504 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5514 | 11 | — | 0100-giac-1.js |
| targetOf | 5526 | 19 | — | 0100-giac-1.js |
| dimSum | 5546 | 1 | — | 0100-giac-1.js |
| powersOf | 5547 | 1 | — | 0100-giac-1.js |
| sourceOf | 5549 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5568 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5569 | 1 | — | 0100-giac-1.js |
| otherKind | 5570 | 1 | — | 0100-giac-1.js |
| nearKind | 5573 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5631 | 25 | — | 0100-giac-1.js |
| showPreview | 5664 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5676 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5677 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5678 | 39 | — | 0100-giac-1.js |
| inchHint | 5720 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5734 | 1 | — | 0100-giac-1.js |
| symbolNote | 5737 | 21 | — | 0100-giac-1.js |
| inNote | 5759 | 4 | — | 0100-giac-1.js |
| inchNote | 5763 | 10 | — | 0100-giac-1.js |
| cutMessage | 5774 | 6 | — | 0100-giac-1.js |
| STARTING | 5781 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5796 | 1 | — | 0100-giac-1.js |
| fieldStep | 5797 | 1 | — | 0100-giac-1.js |
| later | 5798 | 1 | — | 0100-giac-1.js |
| waits | 5799 | 1 | — | 0100-giac-1.js |
| commit | 5820 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5839 | 5 | — | 0100-giac-1.js |
| unanswered | 5846 | 7 | — | 0100-giac-1.js |
| exactCame | 5856 | 3 | — | 0100-giac-1.js |
| commitWork | 5859 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6144 | 1 | — | 0100-giac-1.js |
| keptStale | 6145 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6149 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6153 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6164 | 11 | — | 0100-giac-1.js |
| keepLine | 6175 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6216 | 20 | — | 0100-giac-1.js |
| releaseKept | 6238 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6270 | 1 | — | 0100-giac-1.js |
| keptCut | 6277 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6328 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6353 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6386 | 16 | — | 0100-giac-1.js |
| definitionKept | 6404 | 23 | — | 0100-giac-1.js |
| definitionMade | 6427 | 11 | — | 0100-giac-1.js |
| setInput | 6438 | 12 | — | 0100-giac-1.js |
| hasAns | 6456 | 1 | — | 0110-giac-2.js |
| ansResolved | 6457 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6478 | 7 | — | 0110-giac-2.js |
| announce | 6510 | 7 | — | 0110-giac-2.js |
| formBoxes | 6543 | 1 | — | 0110-giac-2.js |
| cfRow | 6545 | 1 | — | 0110-giac-2.js |
| cfCol | 6546 | 1 | — | 0110-giac-2.js |
| cfOp | 6547 | 1 | — | 0110-giac-2.js |
| cfBig | 6548 | 1 | — | 0110-giac-2.js |
| cfT | 6549 | 1 | — | 0110-giac-2.js |
| cfLbl | 6550 | 1 | — | 0110-giac-2.js |
| textWidth | 6650 | 1 | — | 0110-giac-2.js |
| cfTeX | 6652 | 1 | — | 0110-giac-2.js |
| renderTeX | 6653 | 4 | — | 0110-giac-2.js |
| scanBox | 6661 | 11 | — | 0110-giac-2.js |
| boxText | 6673 | 5 | — | 0110-giac-2.js |
| asUnknown | 6681 | 5 | — | 0110-giac-2.js |
| formUnknown | 6689 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6691 | 9 | — | 0110-giac-2.js |
| formVar | 6701 | 5 | — | 0110-giac-2.js |
| formValue | 6706 | 10 | — | 0110-giac-2.js |
| eqNames | 6717 | 4 | — | 0110-giac-2.js |
| countEq | 6721 | 1 | — | 0110-giac-2.js |
| formProblems | 6723 | 36 | — | 0110-giac-2.js |
| formMissing | 6760 | 9 | — | 0110-giac-2.js |
| openForm | 6770 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6893 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6955 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6979 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7029 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7033 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7068 | 7 | — | 0110-giac-2.js |
| showCellPos | 7075 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7080 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7109 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7119 | 1 | — | 0110-giac-2.js |
| buildEquations | 7120 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7154 | 2 | — | 0110-giac-2.js |
| removeEquation | 7156 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7167 | 6 | — | 0110-giac-2.js |
| eqSide | 7174 | 5 | — | 0110-giac-2.js |
| solveExpr | 7179 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7193 | 4 | — | 0110-giac-2.js |
| closeForm | 7197 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7209 | 4 | — | 0110-giac-2.js |
| focusBox | 7216 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7225 | 11 | — | 0110-giac-2.js |
| formEnter | 7239 | 17 | — | 0110-giac-2.js |
| formChanged | 7256 | 68 | — | 0110-giac-2.js |
| revealResult | 7328 | 14 | — | 0110-giac-2.js |
| formInsert | 7343 | 17 | — | 0110-giac-2.js |
| formCalculate | 7360 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7393 | 8 | — | 0110-giac-2.js |
| formRestore | 7401 | 8 | — | 0110-giac-2.js |
| formRemember | 7410 | 19 | — | 0110-giac-2.js |
| keepDraft | 7432 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7437 | 5 | — | 0110-giac-2.js |
| formStep | 7443 | 14 | — | 0110-giac-2.js |
| formClear | 7457 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7468 | 23 | — | 0110-giac-2.js |
| matrixCells | 7492 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7502 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7515 | 8 | — | 0110-giac-2.js |
| tableIn | 7532 | 18 | — | 0110-giac-2.js |
| splitRow | 7550 | 1 | — | 0110-giac-2.js |
| pasteValue | 7566 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7574 | 10 | — | 0110-giac-2.js |
| pastedValues | 7585 | 7 | — | 0110-giac-2.js |
| pastedCells | 7593 | 8 | — | 0110-giac-2.js |
| pasteText | 7603 | 6 | — | 0110-giac-2.js |
| clipApi | 7612 | 1 | — | 0110-giac-2.js |
| clipShow | 7615 | 4 | — | 0110-giac-2.js |
| clipLook | 7619 | 8 | — | 0110-giac-2.js |
| clipPaste | 7627 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7640 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7709 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7718 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7747 | 27 | — | 0110-giac-2.js |
| parseBlock | 7775 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7789 | 21 | — | 0110-giac-2.js |
| formPaste | 7810 | 28 | — | 0110-giac-2.js |
| splitTop | 7840 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7851 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7894 | 9 | — | 0110-giac-2.js |
| hasX | 7909 | 1 | — | 0110-giac-2.js |
| r6 | 7910 | 1 | — | 0110-giac-2.js |
| eqVars | 7911 | 4 | — | 0110-giac-2.js |
| formGraphable | 7915 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7935 | 12 | — | 0110-giac-2.js |
| around | 7947 | 1 | — | 0110-giac-2.js |
| pairText | 7949 | 1 | — | 0110-giac-2.js |
| formGraph | 7950 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8034 | 11 | — | 0120-giac-3.js |
| plotSystem | 8046 | 15 | — | 0120-giac-3.js |
| matrixRows | 8072 | 15 | — | 0120-giac-3.js |
| graphRoute | 8087 | 39 | — | 0120-giac-3.js |
| graphOf | 8126 | 23 | — | 0120-giac-3.js |
| graphLabel | 8150 | 2 | — | 0120-giac-3.js |
| plottable | 8157 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8166 | 1 | — | 0120-giac-3.js |
| beforeClose | 8168 | 4 | — | 0120-giac-3.js |
| selectBox | 8174 | 17 | — | 0120-giac-3.js |
| firstPart | 8193 | 1 | — | 0120-giac-3.js |
| referenceParts | 8207 | 1 | — | 0120-giac-3.js |
| referenceText | 8208 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8209 | 1 | — | 0120-giac-3.js |
| lineRefs | 8211 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8212 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8239 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8261 | 1 | — | 0120-giac-3.js |
| asValue | 8264 | 1 | — | 0120-giac-3.js |
| refsPut | 8266 | 23 | — | 0120-giac-3.js |
| putAns | 8295 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8306 | 1 | — | 0120-giac-3.js |
| isOwnName | 8317 | 1 | — | 0120-giac-3.js |
| ansApart | 8318 | 1 | — | 0120-giac-3.js |
| ansFixed | 8319 | 12 | — | 0120-giac-3.js |
| ansNot | 8331 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8345 | 1 | — | 0120-giac-3.js |
| hasConstant | 8378 | 4 | — | 0120-giac-3.js |
| rowValue | 8383 | 9 | — | 0120-giac-3.js |
| wrapValue | 8397 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8400 | 7 | — | 0120-giac-3.js |
| roundHowText | 8408 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8414 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8420 | 1 | — | 0120-giac-3.js |
| sureZeros | 8425 | 6 | — | 0120-giac-3.js |
| endsOf | 8432 | 4 | — | 0120-giac-3.js |
| farFrom | 8437 | 8 | — | 0120-giac-3.js |
| halfUlp | 8446 | 1 | — | 0120-giac-3.js |
| keptValue | 8454 | 11 | — | 0120-giac-3.js |
| applyUnc | 8467 | 1 | — | 0120-giac-3.js |
| settlePM | 8472 | 1 | — | 0120-giac-3.js |
| settleUnc | 8477 | 24 | — | 0120-giac-3.js |
| pmRight | 8518 | 1 | — | 0120-giac-3.js |
| lossKind | 8519 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8534 | 1 | — | 0120-giac-3.js |
| lossFound | 8538 | 18 | — | 0120-giac-3.js |
| settleLoss | 8558 | 35 | — | 0120-giac-3.js |
| lossPreview | 8595 | 6 | — | 0120-giac-3.js |
| decParts | 8603 | 1 | — | 0120-giac-3.js |
| sigDigits | 8605 | 1 | — | 0120-giac-3.js |
| roundSig | 8607 | 1 | — | 0120-giac-3.js |
| decAgree | 8609 | 1 | — | 0120-giac-3.js |
| curPrecision | 8611 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8615 | 1 | — | 0120-giac-3.js |
| ansBack | 8631 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8649 | 1 | — | 0120-giac-3.js |
| bigGet | 8655 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8658 | 1 | — | 0120-giac-3.js |
| bigTried | 8659 | 1 | — | 0120-giac-3.js |
| hpGet | 8660 | 1 | — | 0120-giac-3.js |
| selUnc | 8664 | 5 | — | 0120-giac-3.js |
| lineUsable | 8670 | 1 | — | 0120-giac-3.js |
| refApprox | 8672 | 7 | — | 0120-giac-3.js |
| refineRefs | 8683 | 36 | — | 0120-giac-3.js |
| askExact | 8729 | 8 | — | 0120-giac-3.js |
| askValue | 8737 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8753 | 23 | — | 0120-giac-3.js |
| knowSure | 8778 | 26 | — | 0120-giac-3.js |
| sureRefs | 8805 | 6 | — | 0120-giac-3.js |
| lineAgain | 8816 | 1 | — | 0120-giac-3.js |
| ungrouped | 8817 | 1 | — | 0120-giac-3.js |
| bigExact | 8818 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8859 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8871 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8877 | 4 | — | 0120-giac-3.js |
| insertResult | 8882 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8921 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8930 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8932 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8938 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8939 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8947 | 1 | — | 0120-giac-3.js |
| renderHistory | 8955 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8994 | 6 | — | 0120-giac-3.js |
| drawOlder | 9000 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9018 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9022 | 12 | — | 0120-giac-3.js |
| historyItem | 9035 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9098 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9124 | 16 | — | 0120-giac-3.js |
| oneItems | 9147 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9148 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9149 | 11 | — | 0120-giac-3.js |
| oneLines | 9160 | 14 | — | 0120-giac-3.js |
| edgeFade | 9176 | 6 | — | 0120-giac-3.js |
| fadeSel | 9186 | 1 | — | 0120-giac-3.js |
| fadesIn | 9187 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9200 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9213 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9244 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9296 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9297 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9305 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9340 | 1 | — | 0120-giac-3.js |
| historyMenu | 9341 | 93 | — | 0120-giac-3.js |
| functionOfX | 9436 | 8 | — | 0120-giac-3.js |
| outerParens | 9445 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9460 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9519 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9529 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9539 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9552 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9557 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9570 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9572 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9585 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9588 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9609 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9615 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9616 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9623 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9653 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9654 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9658 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9676 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9794 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9842 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10033 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10095 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10130 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10151 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11265 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11279 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11282 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11288 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11289 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11306 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11310 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11311 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11323 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11333 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11395 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11435 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11568 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11610 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11617 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11618 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11630 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11631 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11632 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11633 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11639 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11665 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11679 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11686 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11702 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11771 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11813 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11822 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11831 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11840 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11850 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11866 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11874 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11880 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11896 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11901 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11913 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11914 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11916 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11919 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11925 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11938 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11939 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11941 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11948 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11969 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11980 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11991 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12012 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12022 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12032 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12039 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12047 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12048 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12097 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12101 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12111 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12160 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12178 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12179 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12180 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12181 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12184 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12189 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12196 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12199 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12212 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12214 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12225 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12233 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12261 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12263 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12277 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12293 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12327 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12341 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12348 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12349 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12361 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12366 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12528 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12538 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12556 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12565 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12586 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12592 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12613 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12619 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12629 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12644 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12676 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12681 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12720 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12750 | 4 | — | 0150-a-line-of-the.js |
| layers | 12754 | 17 | — | 0150-a-line-of-the.js |
| panel | 12773 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12818 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12893 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12901 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12918 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12969 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12999 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13026 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13031 | 14 | — | 0160-examples.js |
| runStarter | 13045 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13055 | 1 | — | 0160-examples.js |
| useExample | 13197 | 4 | — | 0160-examples.js |
| openExamples | 13201 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13237 | 8 | — | 0170-catalogs.js |
| readCatalog | 13252 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13318 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13326 | 7 | — | 0170-catalogs.js |
| catName | 13374 | 1 | — | 0170-catalogs.js |
| openCatalog | 13544 | 67 | — | 0170-catalogs.js |
| localName | 13616 | 8 | — | 0170-catalogs.js |
| catalogRow | 13624 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13664 | 6 | — | 0170-catalogs.js |
| argSep | 13672 | 1 | — | 0170-catalogs.js |
| syntaxText | 13673 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13684 | 4 | — | 0170-catalogs.js |
| useItem | 13688 | 5 | — | 0170-catalogs.js |
| unitText | 13731 | 5 | — | 0170-catalogs.js |
| loadSugData | 13736 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13743 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13771 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13787 | 15 | — | 0170-catalogs.js |
| unitsIn | 13804 | 14 | — | 0170-catalogs.js |
| unitNote | 13818 | 1 | — | 0170-catalogs.js |
| conversionChips | 13856 | 13 | — | 0170-catalogs.js |
| nameChips | 13871 | 40 | — | 0170-catalogs.js |
| unitCategory | 13912 | 4 | — | 0170-catalogs.js |
| showSuggest | 13916 | 11 | — | 0170-catalogs.js |
| applySuggest | 13928 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13955 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13997 | 62 | — | 0170-catalogs.js |
| argContext | 14065 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14083 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14120 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14152 | 1 | — | 0180-plot.js |
| topParts | 14154 | 12 | — | 0180-plot.js |
| topEquals | 14167 | 9 | — | 0180-plot.js |
| polarText | 14177 | 1 | — | 0180-plot.js |
| lineItems | 14179 | 28 | — | 0180-plot.js |
| equal2dKey | 14211 | 1 | — | 0180-plot.js |
| equal2dFor | 14212 | 9 | — | 0180-plot.js |
| plotItems | 14221 | 7 | — | 0180-plot.js |
| itemDefines | 14231 | 1 | — | 0180-plot.js |
| boxKind | 14246 | 1 | — | 0180-plot.js |
| tRange | 14248 | 1 | — | 0180-plot.js |
| sampleCurve | 14250 | 28 | — | 0180-plot.js |
| marchCells | 14280 | 48 | — | 0180-plot.js |
| gridAxis | 14328 | 1 | — | 0180-plot.js |
| computeImplicit | 14330 | 50 | — | 0180-plot.js |
| implicitWindow | 14381 | 8 | — | 0180-plot.js |
| shownExpr | 14392 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14404 | 1 | — | 0190-sliders.js |
| fkLetters | 14407 | 4 | — | 0190-sliders.js |
| sliderLetters | 14411 | 10 | — | 0190-sliders.js |
| withSliders | 14422 | 4 | — | 0190-sliders.js |
| sliderOf | 14429 | 9 | — | 0190-sliders.js |
| sliderSet | 14438 | 5 | — | 0190-sliders.js |
| sliderValues | 14443 | 5 | — | 0190-sliders.js |
| sliderShown | 14448 | 1 | — | 0190-sliders.js |
| sliderBox | 14451 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14579 | 22 | — | 0190-sliders.js |
| sliderGif | 14603 | 39 | — | 0190-sliders.js |
| frameWithBand | 14643 | 12 | — | 0190-sliders.js |
| closedCurve | 14657 | 6 | — | 0190-sliders.js |
| selfCrossings | 14669 | 35 | — | 0190-sliders.js |
| crossesItself | 14704 | 40 | — | 0190-sliders.js |
| polarCover | 14753 | 42 | — | 0190-sliders.js |
| overlapShare | 14795 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14835 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14866 | 1 | — | 0190-sliders.js |
| curveValue | 14867 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14888 | 23 | — | 0190-sliders.js |
| computeCurves | 14911 | 12 | — | 0190-sliders.js |
| curvesBox | 14924 | 8 | — | 0190-sliders.js |
| drawCurves | 14932 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14952 | 10 | — | 0190-sliders.js |
| openPlot | 14962 | 213 | — | 0190-sliders.js |
| openPlotWith | 15183 | 30 | — | 0190-sliders.js |
| askEngine | 15218 | 4 | — | 0190-sliders.js |
| askNumber | 15227 | 4 | — | 0190-sliders.js |
| askText | 15233 | 1 | — | 0190-sliders.js |
| withoutC | 15237 | 8 | — | 0190-sliders.js |
| applyPending | 15246 | 45 | — | 0190-sliders.js |
| compute | 15291 | 98 | — | 0190-sliders.js |
| autoView | 15389 | 50 | — | 0190-sliders.js |
| ctlRoom | 15440 | 4 | — | 0190-sliders.js |
| withoutRoom | 15445 | 5 | — | 0190-sliders.js |
| gifRoom | 15451 | 5 | — | 0190-sliders.js |
| niceStep | 15456 | 6 | — | 0190-sliders.js |
| fmt | 15463 | 7 | — | 0190-sliders.js |
| gridValues | 15472 | 8 | — | 0190-sliders.js |
| viewOk | 15481 | 4 | — | 0190-sliders.js |
| draw | 15485 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15596 | 27 | — | 0190-sliders.js |
| shortValue | 15625 | 10 | — | 0190-sliders.js |
| zoom | 15635 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15666 | 134 | — | 0190-sliders.js |
| showPoint | 15800 | 22 | — | 0190-sliders.js |
| setItems | 15823 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15855 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15903 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15904 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15909 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15925 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15929 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15930 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15945 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15974 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15988 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16013 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16075 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16080 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16081 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16083 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16087 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16099 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16113 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16119 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16128 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16154 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16172 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16196 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16208 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16217 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16220 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16222 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16230 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16250 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16273 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16281 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16283 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16297 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16323 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16325 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16331 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16353 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16355 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16375 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16398 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16404 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16411 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16433 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16464 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16470 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16480 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16512 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16532 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16534 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16544 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16562 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16570 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16577 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16594 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16606 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16619 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16621 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16626 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16632 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16633 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16635 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16636 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16643 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16653 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16661 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16713 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16734 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16739 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16747 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16762 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16794 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16863 | 65 | — | 0230-area.js |
| syncAreaBox | 16929 | 8 | — | 0230-area.js |
| setAreaOpen | 16939 | 11 | — | 0230-area.js |
| revToggled | 16952 | 11 | — | 0230-area.js |
| revFailed | 16971 | 6 | — | 0230-area.js |
| revLit | 16977 | 1 | — | 0230-area.js |
| revTo3d | 16978 | 25 | — | 0230-area.js |
| revHint | 17005 | 13 | — | 0230-area.js |
| revReady | 17020 | 7 | — | 0230-area.js |
| buildShapes | 17031 | 27 | — | 0230-area.js |
| buildShapes2d | 17058 | 1 | — | 0230-area.js |
| drawShape2d | 17061 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17073 | 23 | — | 0230-area.js |
| areaG | 17096 | 1 | — | 0230-area.js |
| areaTyped | 17100 | 1 | — | 0230-area.js |
| areaPairChanged | 17101 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17173 | 16 | — | 0230-area.js |
| findCrossings | 17193 | 44 | — | 0230-area.js |
| crossingsOver | 17240 | 12 | — | 0230-area.js |
| short | 17253 | 1 | — | 0230-area.js |
| splitRoots | 17255 | 8 | — | 0230-area.js |
| computeArea | 17266 | 12 | — | 0230-area.js |
| areaNotDrawn | 17279 | 10 | — | 0230-area.js |
| areaKey | 17290 | 4 | — | 0230-area.js |
| showAreaMode | 17294 | 7 | — | 0230-area.js |
| setAreaMode | 17301 | 11 | — | 0230-area.js |
| revealArea | 17313 | 9 | — | 0230-area.js |
| computeAreaOnly | 17323 | 95 | — | 0230-area.js |
| seriesY | 17420 | 11 | — | 0230-area.js |
| drawArea | 17431 | 88 | — | 0230-area.js |
| fmtK | 17520 | 5 | — | 0230-area.js |
| revState | 17526 | 4 | — | 0230-area.js |
| revUndoable | 17530 | 12 | — | 0230-area.js |
| revRestore | 17542 | 7 | — | 0230-area.js |
| revOpen | 17550 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17569 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17570 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17572 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17577 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17589 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17592 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17605 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17620 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17669 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17676 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17683 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17694 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17717 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17738 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17752 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17762 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17766 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17821 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17823 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17969 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17996 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18087 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18233 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18265 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18278 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18294 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18295 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18297 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18309 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18322 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18329 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18333 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18344 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18550 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18567 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18733 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18751 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18754 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18778 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18798 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18805 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18830 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18843 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18909 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19022 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19057 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19070 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19100 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19122 | 1 | — | 0260-volume.js |
| shapeTo3d | 19124 | 7 | — | 0260-volume.js |
| buildVolume3d | 19131 | 146 | — | 0260-volume.js |
| volumeAuto | 19279 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19291 | 7 | — | 0260-volume.js |
| drawSphere | 19300 | 26 | — | 0260-volume.js |
| clearVolume | 19327 | 8 | — | 0260-volume.js |
| setVolumeShade | 19337 | 15 | — | 0260-volume.js |
| solidNow | 19360 | 7 | — | 0260-volume.js |
| showSolidValues | 19367 | 17 | — | 0260-volume.js |
| solidRefresh | 19385 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19390 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19397 | 30 | — | 0260-volume.js |
| volumeSetup | 19428 | 10 | — | 0260-volume.js |
| realRegion | 19448 | 10 | — | 0260-volume.js |
| findRealRegion | 19458 | 58 | — | 0260-volume.js |
| signChanges | 19517 | 9 | — | 0260-volume.js |
| polar | 19526 | 1 | — | 0260-volume.js |
| regionExpr | 19529 | 6 | — | 0260-volume.js |
| regionNumeric | 19537 | 10 | — | 0260-volume.js |
| regionDigits | 19548 | 1 | — | 0260-volume.js |
| regionExact | 19554 | 1 | — | 0260-volume.js |
| regionIntegral | 19557 | 8 | — | 0260-volume.js |
| aboutValue | 19566 | 1 | — | 0260-volume.js |
| computeVolume | 19569 | 32 | — | 0260-volume.js |
| encOffer | 19604 | 9 | — | 0260-volume.js |
| computeSurface | 19615 | 71 | — | 0260-volume.js |
| encD | 19709 | 1 | — | 0260-volume.js |
| encGrid | 19711 | 5 | — | 0260-volume.js |
| encParts | 19717 | 22 | — | 0260-volume.js |
| encEdge | 19741 | 14 | — | 0260-volume.js |
| nearSimples | 19756 | 12 | — | 0260-volume.js |
| nearSimple | 19768 | 1 | — | 0260-volume.js |
| shiftSq | 19770 | 1 | — | 0260-volume.js |
| encValues | 19772 | 1 | — | 0260-volume.js |
| encRound | 19774 | 39 | — | 0260-volume.js |
| encRect | 19815 | 33 | — | 0260-volume.js |
| encSum | 19850 | 28 | — | 0260-volume.js |
| encNumeric | 19880 | 6 | — | 0260-volume.js |
| encText | 19887 | 12 | — | 0260-volume.js |
| encExpr | 19901 | 13 | — | 0260-volume.js |
| encIntegral | 19916 | 20 | — | 0260-volume.js |
| encRegion | 19939 | 34 | — | 0260-volume.js |
| computeEnclosed | 19974 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20064 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20065 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20078 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20090 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20111 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20113 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20213 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20286 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20303 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20303 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20305 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20313 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20328 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20336 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20342 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20377 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20387 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20399 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20483 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20489 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20498 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20577 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20579 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20588 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20613 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20644 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20710 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20730 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20743 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20754 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20755 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20761 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20819 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20820 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20820 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20821 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20822 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20823 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20824 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20861 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20875 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20876 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20882 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20906 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20915 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20950 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20957 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20960 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20967 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20985 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20992 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21020 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21026 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21027 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21217 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21230 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21280 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21288 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21304 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21338 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21356 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21357 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21364 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21370 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21382 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21387 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21402 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21421 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21442 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21492 | 10 | — | 0290-3d-plot-1.js |
| labText | 21503 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21506 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21507 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21518 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21533 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21538 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21557 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21572 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21601 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21603 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21605 | 1 | — | 0290-3d-plot-1.js |
| digits | 21607 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21617 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21621 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21628 | 29 | — | 0290-3d-plot-1.js |
| digText | 21658 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21667 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21669 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21671 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21675 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21687 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21767 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21776 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21792 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21799 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21972 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21999 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22028 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22049 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22061 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22074 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22087 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22145 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22148 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22177 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22255 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22286 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22327 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22372 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22379 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22385 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22394 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22399 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22405 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22406 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22407 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22411 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22412 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22413 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22421 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22473 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22497 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22554 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22584 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22617 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22641 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22648 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22707 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22714 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22925 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22944 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22987 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22990 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22991 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22993 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22997 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23003 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23118 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23167 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23187 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23322 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23335 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23392 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23513 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23678 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23721 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23922 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23943 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23945 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23956 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23975 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24006 | 1 | — | 0310-3d-plot-3.js |
| pp | 24008 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24011 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24018 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24028 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24035 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24073 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24113 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24121 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24128 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24158 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24160 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24167 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24184 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24198 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24273 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24388 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24458 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24487 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24540 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24565 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24624 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24636 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24888 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24892 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25679 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25692 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25713 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25744 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25964 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25965 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25967 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25976 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25977 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25979 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25982 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25983 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25989 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26000 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26001 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26014 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26047 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26061 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26081 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26104 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26128 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26148 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26165 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26170 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26176 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26190 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26191 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26208 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26234 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26248 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26272 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26285 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26312 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26856 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26862 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26866 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26867 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26868 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26874 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26893 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26951 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26955 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26961 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26969 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26982 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27187 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27244 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27247 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27250 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27251 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27252 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27278 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27285 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27297 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27306 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27326 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27349 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27355 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27359 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27378 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27416 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27460 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27494 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27496 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27497 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27503 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27505 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27517 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27530 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27542 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27553 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27572 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27585 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27607 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27614 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27626 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27631 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27676 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27704 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27719 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27767 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28015 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28040 | 14 | — | 0380-user-definitions.js |
| noteNames | 28055 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28074 | 8 | — | 0380-user-definitions.js |
| noArgument | 28083 | 1 | — | 0380-user-definitions.js |
| savedForm | 28085 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28090 | 30 | — | 0380-user-definitions.js |
| renameDef | 28124 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28135 | 5 | — | 0380-user-definitions.js |
| defsNow | 28173 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28179 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28195 | 1 | — | 0380-user-definitions.js |
| openDefs | 28196 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28351 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28359 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28378 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28406 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28416 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28417 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28426 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28437 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28447 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28491 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28512 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28524 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28537 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28550 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28551 | 28 | — | 0400-history-search-selection.js |
| selKey | 28584 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28585 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28609 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28634 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28642 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28671 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28678 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28692 | 15 | — | 0400-history-search-selection.js |
| selMore | 28707 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28780 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28785 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28797 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28798 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28814 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28823 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28853 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28867 | 7 | — | 0410-memory-keys.js |
| showMemory | 28874 | 11 | — | 0410-memory-keys.js |
| memOp | 28891 | 19 | memory | 0410-memory-keys.js |
| unitNow | 28911 | 1 | — | 0410-memory-keys.js |
| memRecall | 28920 | 3 | — | 0410-memory-keys.js |
| memAdd | 28925 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_232 | 28996 | 10 | — | 0420-what-is-new.js |
| NEWS_231 | 29006 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 29020 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29037 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29042 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29059 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29069 | 5 | — | 0420-what-is-new.js |
| CARDS | 29076 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29085 | 5 | — | 0420-what-is-new.js |
| closeNews | 29092 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29093 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29137 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29160 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29161 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29164 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29175 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29177 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29205 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29211 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29219 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29224 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29233 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29283 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29285 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29301 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29311 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29321 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29329 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29331 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29352 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29374 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29392 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29401 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29418 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29421 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29427 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29436 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29446 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29457 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29482 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29486 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29493 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29514 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29515 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29529 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29535 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29541 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29556 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29660 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29667 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29695 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29701 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29710 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29717 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29724 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29730 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29735 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29740 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29741 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29742 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29751 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29756 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29767 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29774 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29798 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29801 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29818 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29849 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29859 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29864 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29867 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29870 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29874 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29885 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29904 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30126 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30143 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30145 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30153 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30157 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30164 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30173 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30180 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30187 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30210 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30211 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30215 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30227 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30241 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30303 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30336 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30423 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30436 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30473 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30475 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30477 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30480 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30487 | 1 | — | 0440-everyday-calculations.js |
| grown | 30490 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30492 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30571 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30573 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30612 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30619 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30621 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30622 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30624 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30624 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30626 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30628 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30631 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30635 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30635 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30637 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30638 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30639 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30641 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30643 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30656 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30660 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30661 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30665 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30724 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30734 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30744 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30842 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30916 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30965 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31042 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31086 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31096 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31156 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31163 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31165 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31185 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31186 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31187 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31189 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31192 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31193 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31239 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31254 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31258 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31264 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31270 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31317 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31333 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31335 | 5 | — | 0460-statistics-1.js |
| statNum | 31341 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31356 | 5 | — | 0460-statistics-1.js |
| statVal | 31365 | 4 | — | 0460-statistics-1.js |
| statPlain | 31377 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31388 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31400 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31412 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31425 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31432 | 4 | — | 0460-statistics-1.js |
| statMedian | 31442 | 1 | — | 0460-statistics-1.js |
| statSum | 31446 | 5 | — | 0460-statistics-1.js |
| statOne | 31452 | 17 | — | 0460-statistics-1.js |
| allSame | 31472 | 1 | — | 0460-statistics-1.js |
| statLine | 31475 | 17 | — | 0460-statistics-1.js |
| statR2 | 31494 | 10 | — | 0460-statistics-1.js |
| statModels | 31505 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31622 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31636 | 1 | — | 0460-statistics-1.js |
| notePut | 31637 | 1 | — | 0460-statistics-1.js |
| noteSum | 31638 | 1 | — | 0460-statistics-1.js |
| cellPut | 31641 | 1 | — | 0460-statistics-1.js |
| cellSum | 31642 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31643 | 21 | — | 0460-statistics-1.js |
| slipKey | 31692 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31694 | 155 | — | 0460-statistics-1.js |
| importDecode | 31866 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31884 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31905 | 7 | — | 0460-statistics-1.js |
| importParse | 31913 | 33 | — | 0460-statistics-1.js |
| importFailText | 31946 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31960 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31975 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32051 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32075 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32081 | 2 | — | 0460-statistics-1.js |
| noteWord | 32085 | 1 | — | 0460-statistics-1.js |
| noteUses | 32087 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32101 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32791 | 9 | — | 0470-statistics-2.js |
| DISTS | 32801 | 7 | — | 0470-statistics-2.js |
| distCheck | 32810 | 7 | — | 0470-statistics-2.js |
| distPdf | 32818 | 14 | — | 0470-statistics-2.js |
| distMoments | 32853 | 7 | — | 0470-statistics-2.js |
| distRange | 32860 | 8 | — | 0470-statistics-2.js |
| distExpr | 32874 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32889 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32909 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32952 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32980 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32996 | 8 | — | 0470-statistics-2.js |
| tickNum | 33004 | 1 | — | 0470-statistics-2.js |
| binStep | 33008 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33019 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33021 | 1 | — | 0470-statistics-2.js |
| statsNow | 33027 | 1 | — | 0470-statistics-2.js |
| statsWith | 33034 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33046 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33069 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33083 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33837 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33843 | 5 | — | 0470-statistics-2.js |
| unitKind | 33861 | 1 | — | 0470-statistics-2.js |
| convUnits | 33864 | 1 | — | 0470-statistics-2.js |
| unitShort | 33866 | 1 | — | 0470-statistics-2.js |
| unitName | 33868 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33870 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33871 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33873 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33875 | 4 | — | 0470-statistics-2.js |
| plainText | 33885 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33887 | 6 | — | 0470-statistics-2.js |
| currencySign | 33894 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33901 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33907 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33909 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33912 | 1 | — | 0470-statistics-2.js |
| unitParts | 33914 | 13 | — | 0470-statistics-2.js |
| unitWords | 33928 | 1 | — | 0470-statistics-2.js |
| unitFind | 33930 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33952 | 33 | — | 0470-statistics-2.js |
| openConverter | 33987 | 5 | — | 0470-statistics-2.js |
| convertPane | 33999 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34006 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34468 | 6 | — | 0480-tools-1.js |
| toolTexts | 34479 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34492 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34501 | 4 | — | 0480-tools-1.js |
| toolMoment | 34510 | 1 | — | 0480-tools-1.js |
| toolCopy | 34511 | 1 | — | 0480-tools-1.js |
| toolKeep | 34512 | 1 | — | 0480-tools-1.js |
| toolMemo | 34514 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34515 | 1 | — | 0480-tools-1.js |
| itApi | 34516 | 8 | — | 0480-tools-1.js |
| loadCAD | 34525 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34531 | 4 | — | 0480-tools-1.js |
| cadApi | 34535 | 12 | — | 0480-tools-1.js |
| openCAD | 34547 | 4 | — | 0480-tools-1.js |
| pickCad | 34553 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34578 | 8 | — | 0480-tools-1.js |
| cadArrived | 34586 | 26 | — | 0480-tools-1.js |
| loadAR | 34613 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34616 | 4 | — | 0480-tools-1.js |
| arApi | 34622 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34629 | 3 | — | 0480-tools-1.js |
| loadTech | 34635 | 4 | — | 0480-tools-1.js |
| jsonOf | 34639 | 1 | — | 0480-tools-1.js |
| techApi | 34640 | 23 | — | 0480-tools-1.js |
| openTech | 34663 | 3 | — | 0480-tools-1.js |
| openToolLine | 34667 | 1 | — | 0480-tools-1.js |
| itKindOf | 34672 | 17 | — | 0480-tools-1.js |
| itWork | 34689 | 4 | — | 0480-tools-1.js |
| itPreview | 34694 | 8 | — | 0480-tools-1.js |
| itCommit | 34703 | 13 | — | 0480-tools-1.js |
| updateItBand | 34719 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34735 | 3 | — | 0480-tools-1.js |
| useTool | 34738 | 11 | — | 0480-tools-1.js |
| toolRow | 34749 | 5 | — | 0480-tools-1.js |
| openTools | 34755 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34823 | 2 | — | 0480-tools-1.js |
| PV | 34826 | 23 | — | 0480-tools-1.js |
| PHYS | 34851 | 146 | — | 0480-tools-1.js |
| typedSig | 34999 | 8 | — | 0480-tools-1.js |
| sigRound | 35011 | 17 | — | 0480-tools-1.js |
| unitShow | 35029 | 1 | — | 0480-tools-1.js |
| supNum | 35030 | 1 | — | 0480-tools-1.js |
| unitDim | 35033 | 8 | — | 0480-tools-1.js |
| closedExpr | 35044 | 1 | — | 0480-tools-1.js |
| physValue | 35045 | 16 | — | 0480-tools-1.js |
| physParse | 35062 | 6 | — | 0480-tools-1.js |
| physAsk | 35081 | 1 | — | 0480-tools-1.js |
| physGate | 35083 | 21 | — | 0480-tools-1.js |
| physSolve | 35104 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35156 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35353 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35354 | 1 | — | 0480-tools-1.js |
| prRng | 35357 | 5 | — | 0480-tools-1.js |
| prGcd | 35362 | 1 | — | 0480-tools-1.js |
| prQ | 35363 | 1 | — | 0480-tools-1.js |
| prQtext | 35364 | 1 | — | 0480-tools-1.js |
| prPoly | 35367 | 9 | — | 0480-tools-1.js |
| prMake | 35377 | 75 | — | 0480-tools-1.js |
| prSteps | 35453 | 1 | — | 0480-tools-1.js |
| prAsk | 35454 | 6 | — | 0480-tools-1.js |
| prAnswer | 35461 | 8 | — | 0480-tools-1.js |
| prParts | 35470 | 7 | — | 0480-tools-1.js |
| prJudge | 35478 | 23 | — | 0480-tools-1.js |
| prHint | 35502 | 11 | — | 0480-tools-1.js |
| prRedo | 35513 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35514 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35515 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35519 | 2 | — | 0480-tools-1.js |
| prIsIT | 35521 | 1 | — | 0480-tools-1.js |
| prSub | 35522 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35523 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35524 | 76 | — | 0480-tools-1.js |
| prAskIT | 35600 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35626 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35638 | 18 | — | 0480-tools-1.js |
| prHintIT | 35657 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35685 | 32 | — | 0480-tools-1.js |
| itGoName | 35833 | 6 | — | 0490-tools-2.js |
| itGo | 35839 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35844 | 23 | — | 0490-tools-2.js |
| openITIndex | 35867 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35881 | 13 | — | 0490-tools-2.js |
| prPrint | 35894 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35904 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36014 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36098 | 1 | — | 0490-tools-2.js |
| cardOf | 36107 | 1 | — | 0490-tools-2.js |
| levelName | 36108 | 1 | — | 0490-tools-2.js |
| openLearn | 36109 | 31 | — | 0490-tools-2.js |
| cardGraph | 36141 | 37 | — | 0490-tools-2.js |
| cardExample | 36182 | 18 | — | 0490-tools-2.js |
| cardSection | 36200 | 1 | — | 0490-tools-2.js |
| symLearned | 36217 | 1 | — | 0490-tools-2.js |
| symDictInto | 36218 | 25 | — | 0490-tools-2.js |
| symExample | 36247 | 7 | — | 0490-tools-2.js |
| symSlider | 36255 | 28 | — | 0490-tools-2.js |
| openSymCard | 36284 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36311 | 33 | — | 0490-tools-2.js |
| openCard | 36345 | 34 | — | 0490-tools-2.js |
| autoArgs | 36380 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36381 | 27 | — | 0490-tools-2.js |
| keyWhere | 36412 | 8 | — | 0490-tools-2.js |
| howShown | 36420 | 1 | — | 0490-tools-2.js |
| howGo | 36421 | 1 | — | 0490-tools-2.js |
| howRow | 36422 | 9 | — | 0490-tools-2.js |
| cardForLine | 36432 | 24 | — | 0490-tools-2.js |
| cardKeys | 36457 | 1 | — | 0490-tools-2.js |
| cardHow | 36462 | 7 | — | 0490-tools-2.js |
| lsE | 36470 | 1 | — | 0490-tools-2.js |
| lsS | 36471 | 1 | — | 0490-tools-2.js |
| ownText | 36473 | 1 | — | 0490-tools-2.js |
| lessonFill | 36484 | 10 | — | 0490-tools-2.js |
| prHow | 36496 | 1 | — | 0490-tools-2.js |
| unitSheet | 36499 | 10 | — | 0490-tools-2.js |
| newestLine | 36512 | 1 | — | 0490-tools-2.js |
| openToolId | 36513 | 1 | — | 0490-tools-2.js |
| open3dTry | 36521 | 7 | — | 0490-tools-2.js |
| needLine | 36528 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36529 | 36 | — | 0490-tools-2.js |
| openAppCard | 36565 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36584 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36589 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36597 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36609 | 8 | — | 0500-lists.js |
| openLists | 36617 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36641 | 2 | — | 0510-result-actions.js |
| copyActs | 36643 | 1 | — | 0510-result-actions.js |
| valueSheet | 36644 | 6 | — | 0510-result-actions.js |
| resultSheet | 36658 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36671 | 7 | — | 0510-result-actions.js |
| keepResult | 36686 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36696 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36872 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37080 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37122 | 1 | — | 0520-settings.js |
| updateChips | 37123 | 12 | — | 0520-settings.js |
| fitBar | 37143 | 6 | — | 0520-settings.js |
| fitEntry | 37168 | 28 | — | 0520-settings.js |
| fieldInSight | 37198 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37208 | 10 | — | 0520-settings.js |
| precisionOther | 37219 | 6 | — | 0520-settings.js |
| cycle | 37225 | 7 | — | 0520-settings.js |
| quickNow | 37236 | 1 | — | 0520-settings.js |
| quickSheet | 37237 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37259 | 6 | — | 0520-settings.js |
| saveSettings | 37270 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37288 | 5 | — | 0530-about.js |
| shareApp | 37294 | 6 | — | 0530-about.js |
| sendFeedback | 37302 | 9 | — | 0530-about.js |
| openAbout | 37311 | 53 | — | 0530-about.js |
| loadLicenses | 37365 | 10 | — | 0530-about.js |
| openLicenses | 37375 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37404 | 1 | — | 0540-pro.js |
| proPrompt | 37410 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37447 | 5 | — | 0540-pro.js |
| openTerms | 37455 | 1 | — | 0540-pro.js |
| cautionLine | 37461 | 4 | — | 0540-pro.js |
| joinSentences | 37466 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37471 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37483 | 1 | — | 0540-pro.js |
| PRO_LINE | 37485 | 24 | — | 0540-pro.js |
| PRO_INFO | 37510 | 32 | — | 0540-pro.js |
| proFeatures | 37546 | 7 | — | 0540-pro.js |
| proIco | 37576 | 6 | — | 0540-pro.js |
| freeFeatures | 37583 | 6 | — | 0540-pro.js |
| openPro | 37589 | 7 | — | 0540-pro.js |
| proStrip | 37600 | 18 | — | 0540-pro.js |
| fillPro | 37618 | 78 | — | 0540-pro.js |
| buyPro | 37696 | 4 | — | 0540-pro.js |
| restorePro | 37700 | 5 | — | 0540-pro.js |
| proChanged | 37706 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37722 | 30 | — | 0550-export.js |
| plainNumber | 37757 | 4 | — | 0550-export.js |
| clearHistImport | 37769 | 4 | histImport | 0550-export.js |
| importHistory | 37773 | 6 | histImport | 0550-export.js |
| csvContext | 37794 | 6 | — | 0550-export.js |
| readContext | 37800 | 13 | — | 0550-export.js |
| mapSnapshot | 37813 | 1 | — | 0550-export.js |
| fitFormOk | 37818 | 1 | — | 0550-export.js |
| histArith | 37819 | 1 | — | 0550-export.js |
| histValueOk | 37820 | 1 | — | 0550-export.js |
| saysExact | 37823 | 1 | — | 0550-export.js |
| keptValueOk | 37824 | 1 | — | 0550-export.js |
| histDec | 37832 | 1 | — | 0550-export.js |
| histKindCell | 37840 | 1 | — | 0550-export.js |
| histValueCell | 37848 | 1 | — | 0550-export.js |
| histSolFits | 37851 | 9 | — | 0550-export.js |
| histValueFits | 37863 | 21 | — | 0550-export.js |
| histToolFromFile | 37888 | 15 | — | 0550-export.js |
| exprForm | 37907 | 1 | — | 0550-export.js |
| histKeyExpr | 37908 | 1 | — | 0550-export.js |
| histFromComma | 37910 | 7 | — | 0550-export.js |
| histFromFile | 37921 | 6 | — | 0550-export.js |
| histExprFromFile | 37930 | 4 | — | 0550-export.js |
| histMinute | 37936 | 1 | — | 0550-export.js |
| histFileSame | 37949 | 23 | — | 0550-export.js |
| histAnswerKey | 37975 | 6 | — | 0550-export.js |
| histSameLine | 37984 | 2 | — | 0550-export.js |
| renumberRead | 37990 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38005 | 6 | — | 0550-export.js |
| parseHistoryFile | 38012 | 98 | — | 0550-export.js |
| histCsvKey | 38135 | 1 | — | 0550-export.js |
| readHistoryFile | 38144 | 85 | histPinned | 0550-export.js |
| historyFileText | 38233 | 1 | — | 0550-export.js |
| exportHistory | 38236 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38260 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38265 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38273 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38283 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38289 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38298 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38316 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38346 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38369 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38381 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38392 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38430 | 7 | — | 0570-back-pause.js |
| resetKeys | 38441 | 5 | — | 0570-back-pause.js |
| resetSheet | 38446 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38471 | 12 | — | 0570-back-pause.js |
| undoReady | 38485 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38489 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38491 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38494 | 7 | — | 0570-back-pause.js |
| resetAll | 38501 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38531 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38540 | 23 | — | 0570-back-pause.js |
| defsOf | 38563 | 1 | — | 0570-back-pause.js |
| namesGone | 38565 | 10 | — | 0570-back-pause.js |
| putBackLater | 38578 | 7 | — | 0570-back-pause.js |
| lostSheet | 38587 | 10 | — | 0570-back-pause.js |
| resetUndo | 38597 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38658 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38667 | 4 | — | 0570-back-pause.js |
| plainObj | 38671 | 1 | — | 0570-back-pause.js |
| keptInner | 38673 | 1 | — | 0570-back-pause.js |
| nameOk | 38675 | 1 | — | 0570-back-pause.js |
| textOk | 38676 | 1 | — | 0570-back-pause.js |
| defVarOk | 38677 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38678 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38681 | 2 | — | 0570-back-pause.js |
| backupValue | 38684 | 57 | — | 0570-back-pause.js |
| backupCheck | 38744 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38793 | 4 | — | 0570-back-pause.js |
| utf8Size | 38818 | 10 | — | 0570-back-pause.js |
| megabytes | 38828 | 1 | — | 0570-back-pause.js |
| groupedInt | 38829 | 1 | — | 0570-back-pause.js |
| backupOver | 38831 | 35 | — | 0570-back-pause.js |
| backupData | 38867 | 24 | — | 0570-back-pause.js |
| backupExport | 38891 | 31 | — | 0570-back-pause.js |
| backupSaved | 38923 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38937 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38955 | 13 | — | 0570-back-pause.js |
| backupArrived | 38969 | 7 | — | 0570-back-pause.js |
| backupSheet | 38977 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39007 | 1 | — | 0570-back-pause.js |
| defineEach | 39009 | 13 | — | 0570-back-pause.js |
| backupApply | 39022 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39073 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39074 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39107 | 3 | — | 0580-boot.js |
| activeSkin | 39110 | 1 | — | 0580-boot.js |
| skinFace | 39112 | 6 | — | 0580-boot.js |
| openSettingAt | 39119 | 8 | — | 0580-boot.js |
| openThemes | 39128 | 5 | — | 0580-boot.js |
| closeSkinTip | 39138 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39139 | 21 | skinTip | 0580-boot.js |
| tellBars | 39163 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39173 | 7 | — | 0580-boot.js |
| addKeyHint | 39181 | 4 | — | 0580-boot.js |
| syncKeyHints | 39185 | 6 | — | 0580-boot.js |
| fitKeyHints | 39193 | 13 | — | 0580-boot.js |
| applyTheme | 39207 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39238 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39263 | 19 | — | 0580-boot.js |
| chooseLanguage | 39285 | 5 | — | 0580-boot.js |
| langAutoLabel | 39291 | 5 | — | 0580-boot.js |
| langAutoNote | 39296 | 1 | — | 0580-boot.js |
| setLanguage | 39297 | 25 | — | 0580-boot.js |
| laterScript | 39350 | 21 | — | 0580-boot.js |
| holdTaps | 39373 | 18 | — | 0580-boot.js |
| readKatex | 39392 | 19 | — | 0580-boot.js |
| afterStart | 39412 | 1 | — | 0580-boot.js |
| boot | 39413 | 33 | — | 0580-boot.js |
| startEngine | 39448 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39450 | 45 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39495 | 7 | — | 0580-boot.js |
