# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,159、ページの関数の一番上の関数 1,798、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24698 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32823 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31860 | 684 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26118 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5721 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33733 | 255 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24442 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27572 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29670 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14767 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36587 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18144 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26787 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23527 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9690 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20833 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34879 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22520 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21605 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18367 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12205 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23319 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31456 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28001 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18931 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34575 | 146 | tools | 0480-tools-1.js |
| revShells | 17623 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17887 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5031 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15471 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12375 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1872 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2867 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1694 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11432 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1879 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2372 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28182 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8805 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2834 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28295 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31732 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1876 | 57 | 2 | keepLine, releaseKept |
| histSel | 1854 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1881 | 8 | 2 | liveCell, liveCellOff |
| page | 2163 | 8 | 2 | setPage, settingsChanged |
| sugData | 13517 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1856 | 5 | 2 | memAdd, memOp |
| backupTip | 38780 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1854 | 4 | 2 | closeNews, showNews |
| fromBand | 1882 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5650 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5650 | 3 | 2 | commit, commitWork |
| skinTip | 38845 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1854 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1881 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1952 | 2 | 2 | autoFold, foldKeys |
| refitT | 852 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 936 | 1 | 2 | openSettings, saveSettings |
| livePending | 1880 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3587 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5650 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12864 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13517 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37478 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38088 | 1 | 2 | fileSaved, saveText |
| S | 901 | 81 | 1 | openSettings |
| NF | 968 | 46 | 1 | applyNumFmt |
| commaMode | 968 | 30 | 1 | applyNumFmt |
| engineReady | 3587 | 11 | 1 | startEngine |
| ansNos | 1712 | 10 | 1 | setAnsNos |
| PRO | 1254 | 6 | 1 | proChanged |
| dualKeys | 2372 | 6 | 1 | applyDualKeys |
| keysFolded | 2416 | 6 | 1 | foldKeys |
| rpnKeys | 2327 | 5 | 1 | buildKeypad |
| histTouching | 1895 | 4 | 1 | histTouchEnd |
| digitsSeen | 29092 | 4 | 1 | digitsMark |
| histReveal | 1885 | 3 | 1 | revealHistLine |
| pinch | 2012 | 3 | 1 | bindPinch |
| engineName | 36992 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1880 | 2 | 1 | showPreview |
| progEl | 2544 | 2 | 1 | progBand |
| rpnEl | 2744 | 2 | 1 | rpnPaint |
| previewTimer | 3587 | 2 | 1 | exprChanged |
| busyTimer | 5650 | 2 | 1 | commitWork |
| flashTimer | 6014 | 2 | 1 | flashRecorded |
| iRad | 15882 | 2 | 1 | computeCurveSolid |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 337 | 1 | — | 0020-helpers.js |
| trf | 340 | 1 | — | 0020-helpers.js |
| vibrate | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 379 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 384 | 7 | toastTimer | 0020-helpers.js |
| copyText | 393 | 4 | — | 0020-helpers.js |
| openUrl | 397 | 4 | — | 0020-helpers.js |
| manualLang | 411 | 1 | — | 0020-helpers.js |
| manualUrl | 412 | 1 | — | 0020-helpers.js |
| manualPdf | 413 | 1 | — | 0020-helpers.js |
| loadManual | 414 | 11 | — | 0020-helpers.js |
| openManualWeb | 426 | 4 | — | 0020-helpers.js |
| openManual | 431 | 13 | — | 0020-helpers.js |
| renderManual | 444 | 33 | — | 0020-helpers.js |
| manualGo | 477 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 535 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 585 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 830 | 1 | — | 0040-settings.js |
| clampText | 831 | 1 | — | 0040-settings.js |
| textFactor | 832 | 1 | — | 0040-settings.js |
| textScale | 833 | 1 | — | 0040-settings.js |
| histScale | 834 | 1 | — | 0040-settings.js |
| wrapMode | 842 | 1 | — | 0040-settings.js |
| wrapChars | 843 | 1 | — | 0040-settings.js |
| applyWrap | 844 | 5 | — | 0040-settings.js |
| applyTextSize | 853 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 869 | 5 | refitT | 0040-settings.js |
| setTextFactor | 876 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 950 | 4 | — | 0050-number-format.js |
| localeFormat | 957 | 11 | — | 0050-number-format.js |
| groupLike | 975 | 14 | — | 0050-number-format.js |
| applyNumFmt | 990 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1029 | 14 | — | 0050-number-format.js |
| isDigit | 1043 | 1 | — | 0050-number-format.js |
| ungroupDots | 1049 | 5 | — | 0050-number-format.js |
| unApart | 1057 | 1 | — | 0050-number-format.js |
| toInternal | 1058 | 12 | — | 0050-number-format.js |
| basedPoint | 1071 | 1 | — | 0050-number-format.js |
| toDisplay | 1076 | 1 | — | 0050-number-format.js |
| answerDisplay | 1078 | 1 | — | 0050-number-format.js |
| withSigns | 1079 | 7 | — | 0050-number-format.js |
| displayed | 1086 | 8 | — | 0050-number-format.js |
| mathSource | 1111 | 13 | — | 0050-number-format.js |
| commaMath | 1125 | 17 | — | 0050-number-format.js |
| decSign | 1143 | 1 | — | 0050-number-format.js |
| digitSpaces | 1155 | 27 | — | 0050-number-format.js |
| groupedRun | 1185 | 11 | — | 0050-number-format.js |
| barsProblem | 1199 | 5 | — | 0050-number-format.js |
| formatProblem | 1205 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1255 | 8 | — | 0060-pro.js |
| proOffered | 1263 | 1 | — | 0060-pro.js |
| hasPro | 1264 | 1 | — | 0060-pro.js |
| proGate | 1335 | 6 | — | 0060-pro.js |
| maxPrecision | 1341 | 1 | — | 0060-pro.js |
| try3dLeft | 1351 | 4 | — | 0060-pro.js |
| can3d | 1355 | 1 | — | 0060-pro.js |
| may3d | 1357 | 1 | — | 0060-pro.js |
| open3dOk | 1359 | 6 | — | 0060-pro.js |
| startTry3d | 1365 | 6 | — | 0060-pro.js |
| endTry3d | 1372 | 7 | — | 0060-pro.js |
| showTry3d | 1379 | 1 | — | 0060-pro.js |
| trycadLeft | 1384 | 1 | — | 0060-pro.js |
| trycadMark | 1388 | 1 | — | 0060-pro.js |
| trycadWasOn | 1389 | 1 | — | 0060-pro.js |
| cadOk | 1390 | 12 | — | 0060-pro.js |
| endTrycad | 1402 | 6 | — | 0060-pro.js |
| left3d | 1410 | 6 | — | 0060-pro.js |
| reviewApi | 1440 | 4 | — | 0060-pro.js |
| reviewRec | 1444 | 1 | — | 0060-pro.js |
| installTime | 1452 | 6 | — | 0060-pro.js |
| reviewWhy | 1459 | 22 | — | 0060-pro.js |
| reviewMoment | 1482 | 6 | — | 0060-pro.js |
| askReview | 1488 | 6 | — | 0060-pro.js |
| reviewNote | 1494 | 1 | — | 0060-pro.js |
| noteUse | 1500 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1505 | 9 | — | 0060-pro.js |
| reviewDone | 1515 | 7 | — | 0060-pro.js |
| decimalsOnly | 1529 | 1 | — | 0060-pro.js |
| withFraction | 1531 | 1 | — | 0060-pro.js |
| optsFor | 1532 | 4 | — | 0060-pro.js |
| addNotes | 1539 | 4 | — | 0060-pro.js |
| exactBeside | 1546 | 4 | — | 0060-pro.js |
| plainerForms | 1550 | 18 | — | 0060-pro.js |
| engineOpts | 1568 | 7 | — | 0060-pro.js |
| timeLimit | 1599 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1617 | 14 | — | 0070-history.js |
| histLineCheck | 1659 | 16 | — | 0070-history.js |
| validAnsNo | 1675 | 1 | — | 0070-history.js |
| histNoOf | 1693 | 1 | — | 0070-history.js |
| numberLines | 1696 | 6 | histNo | 0070-history.js |
| ansSkip | 1711 | 1 | — | 0070-history.js |
| setAnsNos | 1720 | 4 | ansNos | 0070-history.js |
| ansOf | 1726 | 13 | — | 0070-history.js |
| ansFollowHistory | 1741 | 9 | — | 0070-history.js |
| ansOfNow | 1751 | 7 | — | 0070-history.js |
| keepAsAns | 1760 | 15 | — | 0070-history.js |
| ansAgain | 1775 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1798 | 6 | — | 0070-history.js |
| ansNowAt | 1805 | 6 | — | 0070-history.js |
| toAsk | 1826 | 1 | — | 0070-history.js |
| askUses | 1827 | 16 | — | 0070-history.js |
| saveHistoryNow | 1844 | 1 | — | 0070-history.js |
| trimHistory | 1847 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1906 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1912 | 1 | — | 0080-elements-1.js |
| histUser | 1913 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1914 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1940 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1955 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1966 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1988 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1994 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2013 | 1 | — | 0080-elements-1.js |
| pinchApply | 2016 | 9 | — | 0080-elements-1.js |
| freezeLong | 2029 | 9 | — | 0080-elements-1.js |
| thawLong | 2038 | 1 | — | 0080-elements-1.js |
| bindPinch | 2039 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2149 | 1 | — | 0080-elements-1.js |
| makeKey | 2188 | 46 | — | 0080-elements-1.js |
| bindPress | 2237 | 25 | — | 0080-elements-1.js |
| openVarPop | 2265 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2277 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2283 | 1 | — | 0080-elements-1.js |
| symPage | 2287 | 23 | — | 0080-elements-1.js |
| symFields | 2311 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2328 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2374 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2397 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2398 | 12 | — | 0080-elements-1.js |
| foldKeys | 2417 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2433 | 35 | — | 0080-elements-1.js |
| setPage | 2468 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2481 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2494 | 9 | — | 0080-elements-1.js |
| progOn | 2514 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2515 | 4 | — | 0080-elements-1.js |
| progType | 2520 | 7 | — | 0080-elements-1.js |
| progInt | 2528 | 5 | — | 0080-elements-1.js |
| progParts | 2533 | 11 | — | 0080-elements-1.js |
| progBand | 2545 | 10 | progEl | 0080-elements-1.js |
| progSave | 2555 | 1 | — | 0080-elements-1.js |
| rpnClean | 2571 | 10 | — | 0080-elements-1.js |
| rpnItem | 2582 | 8 | — | 0080-elements-1.js |
| rpnLine | 2591 | 1 | — | 0080-elements-1.js |
| rpnFill | 2593 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2600 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2607 | 1 | — | 0080-elements-1.js |
| rpnSave | 2609 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2610 | 1 | — | 0080-elements-1.js |
| rpnKey | 2614 | 7 | — | 0080-elements-1.js |
| rpnArg | 2624 | 14 | — | 0080-elements-1.js |
| rpnWork | 2641 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2651 | 1 | — | 0080-elements-1.js |
| rpnTake | 2652 | 16 | — | 0080-elements-1.js |
| rpnOp | 2668 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2693 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2704 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2715 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2721 | 7 | — | 0080-elements-1.js |
| rpnShown | 2732 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2745 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2774 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2777 | 6 | — | 0080-elements-1.js |
| progRefresh | 2784 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2789 | 37 | — | 0080-elements-1.js |
| offerUndo | 2835 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2840 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2858 | 6 | — | 0080-elements-1.js |
| nfOpts | 2868 | 1 | — | 0080-elements-1.js |
| tgt | 2872 | 1 | — | 0080-elements-1.js |
| boxed | 2872 | 1 | — | 0080-elements-1.js |
| targetChanged | 2875 | 1 | — | 0080-elements-1.js |
| boxSelected | 2877 | 1 | — | 0080-elements-1.js |
| stepOver | 2879 | 1 | — | 0080-elements-1.js |
| insert | 2880 | 34 | — | 0080-elements-1.js |
| naturalKey | 2919 | 17 | — | 0080-elements-1.js |
| naturalMove | 2938 | 11 | — | 0080-elements-1.js |
| mlOn | 2957 | 1 | — | 0080-elements-1.js |
| mlSetup | 2968 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2999 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3001 | 1 | — | 0080-elements-1.js |
| mlFromField | 3005 | 22 | — | 0080-elements-1.js |
| mlPlain | 3027 | 5 | — | 0080-elements-1.js |
| mlChanged | 3034 | 9 | — | 0080-elements-1.js |
| mlText | 3043 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3044 | 2 | — | 0080-elements-1.js |
| mlWords | 3047 | 5 | — | 0080-elements-1.js |
| mlInsert | 3053 | 14 | — | 0080-elements-1.js |
| mlAction | 3068 | 8 | — | 0080-elements-1.js |
| action | 3076 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3166 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3285 | 14 | — | 0080-elements-1.js |
| autosize | 3299 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3321 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3328 | 15 | — | 0080-elements-1.js |
| revealX | 3343 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3366 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3401 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3402 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3438 | 1 | — | 0086-key-modes.js |
| kmParen | 3440 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3446 | 5 | — | 0086-key-modes.js |
| kmBuild | 3451 | 12 | — | 0086-key-modes.js |
| firstModes | 3464 | 5 | — | 0086-key-modes.js |
| kmTitle | 3469 | 1 | — | 0086-key-modes.js |
| kmChoose | 3470 | 5 | — | 0086-key-modes.js |
| kmSet | 3475 | 4 | — | 0086-key-modes.js |
| kmSync | 3480 | 23 | — | 0086-key-modes.js |
| kmLeave | 3504 | 1 | — | 0086-key-modes.js |
| focusExpr | 3505 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3519 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3538 | 9 | — | 0090-elements-2.js |
| givenExpr | 3554 | 23 | — | 0090-elements-2.js |
| normalizeField | 3577 | 7 | — | 0090-elements-2.js |
| noteField | 3594 | 9 | — | 0090-elements-2.js |
| stepField | 3603 | 13 | — | 0090-elements-2.js |
| syncTyping | 3618 | 1 | — | 0090-elements-2.js |
| exprChanged | 3619 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3640 | 1 | — | 0090-elements-2.js |
| asRead | 3641 | 1 | — | 0090-elements-2.js |
| treeProblem | 3643 | 23 | — | 0090-elements-2.js |
| isOpen | 3667 | 1 | — | 0090-elements-2.js |
| updateMathView | 3671 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3704 | 9 | — | 0090-elements-2.js |
| mathMarks | 3716 | 9 | — | 0090-elements-2.js |
| naturalSource | 3729 | 8 | — | 0090-elements-2.js |
| revealAt | 3737 | 10 | — | 0090-elements-2.js |
| revealIn | 3748 | 5 | — | 0090-elements-2.js |
| inputNotes | 3799 | 72 | — | 0090-elements-2.js |
| withNotes | 3873 | 10 | — | 0090-elements-2.js |
| previewFor | 3885 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3910 | 9 | — | 0090-elements-2.js |
| previewRefs | 3922 | 9 | — | 0090-elements-2.js |
| stopPreview | 3933 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3934 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3973 | 17 | — | 0090-elements-2.js |
| resultOf | 3992 | 1 | — | 0090-elements-2.js |
| shownText | 3993 | 6 | — | 0090-elements-2.js |
| displayResult | 3999 | 7 | — | 0090-elements-2.js |
| copyResultText | 4008 | 5 | — | 0090-elements-2.js |
| latexOf | 4016 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4050 | 20 | — | 0090-elements-2.js |
| ungroupText | 4072 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4078 | 4 | — | 0090-elements-2.js |
| resultText | 4082 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4093 | 40 | — | 0090-elements-2.js |
| supText | 4146 | 1 | — | 0090-elements-2.js |
| topApprox | 4148 | 13 | — | 0090-elements-2.js |
| answerWords | 4164 | 6 | — | 0090-elements-2.js |
| resultLines | 4171 | 7 | — | 0090-elements-2.js |
| hasUnits | 4179 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4185 | 7 | — | 0090-elements-2.js |
| numberNodes | 4195 | 41 | — | 0090-elements-2.js |
| plainInto | 4237 | 14 | — | 0090-elements-2.js |
| groupText | 4257 | 14 | — | 0090-elements-2.js |
| mathWords | 4275 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4339 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4370 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4407 | 7 | — | 0090-elements-2.js |
| showResult | 4414 | 20 | — | 0090-elements-2.js |
| showReply | 4434 | 1 | — | 0090-elements-2.js |
| fitLines | 4437 | 34 | — | 0090-elements-2.js |
| isMathWord | 4474 | 1 | — | 0090-elements-2.js |
| mathResult | 4477 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4688 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4689 | 6 | — | 0090-elements-2.js |
| argName | 4775 | 8 | — | 0090-elements-2.js |
| argNames | 4783 | 1 | — | 0090-elements-2.js |
| kindText | 4784 | 7 | — | 0090-elements-2.js |
| localMessage | 4793 | 16 | — | 0090-elements-2.js |
| sayable | 4817 | 1 | — | 0090-elements-2.js |
| POLE | 4818 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4819 | 1 | — | 0090-elements-2.js |
| typedCall | 4821 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4825 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4836 | 1 | — | 0100-giac-1.js |
| casKind | 4840 | 4 | — | 0100-giac-1.js |
| lateReply | 4844 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4846 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4859 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4860 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4870 | 7 | — | 0100-giac-1.js |
| casHint | 4878 | 13 | — | 0100-giac-1.js |
| casLoad | 4894 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4898 | 9 | — | 0100-giac-1.js |
| casFailText | 4909 | 1 | — | 0100-giac-1.js |
| casPlain | 4916 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4917 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4922 | 6 | — | 0100-giac-1.js |
| casChecks | 4931 | 1 | — | 0100-giac-1.js |
| casSame | 4932 | 1 | — | 0100-giac-1.js |
| casClose | 4932 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4933 | 1 | — | 0100-giac-1.js |
| casCheck | 4933 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4940 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4970 | 21 | — | 0100-giac-1.js |
| casAngled | 4996 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5002 | 16 | — | 0100-giac-1.js |
| casSigned | 5021 | 9 | — | 0100-giac-1.js |
| casTry | 5031 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5179 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5202 | 64 | — | 0100-giac-1.js |
| whyNone | 5267 | 6 | — | 0100-giac-1.js |
| topArgs | 5274 | 10 | — | 0100-giac-1.js |
| orderNote | 5286 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5289 | 1 | — | 0100-giac-1.js |
| engineForm | 5290 | 1 | — | 0100-giac-1.js |
| exactAgain | 5301 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5312 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5350 | 15 | — | 0100-giac-1.js |
| quantityName | 5365 | 1 | — | 0100-giac-1.js |
| dimText | 5367 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5379 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5389 | 11 | — | 0100-giac-1.js |
| targetOf | 5401 | 19 | — | 0100-giac-1.js |
| dimSum | 5421 | 1 | — | 0100-giac-1.js |
| powersOf | 5422 | 1 | — | 0100-giac-1.js |
| sourceOf | 5424 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5443 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5444 | 1 | — | 0100-giac-1.js |
| otherKind | 5445 | 1 | — | 0100-giac-1.js |
| nearKind | 5448 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5500 | 25 | — | 0100-giac-1.js |
| showPreview | 5533 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5545 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5546 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5547 | 39 | — | 0100-giac-1.js |
| inchHint | 5589 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5603 | 1 | — | 0100-giac-1.js |
| symbolNote | 5606 | 21 | — | 0100-giac-1.js |
| inNote | 5628 | 4 | — | 0100-giac-1.js |
| inchNote | 5632 | 10 | — | 0100-giac-1.js |
| cutMessage | 5643 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5665 | 1 | — | 0100-giac-1.js |
| fieldStep | 5666 | 1 | — | 0100-giac-1.js |
| later | 5667 | 1 | — | 0100-giac-1.js |
| waits | 5668 | 1 | — | 0100-giac-1.js |
| commit | 5689 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5708 | 7 | — | 0100-giac-1.js |
| exactCame | 5718 | 3 | — | 0100-giac-1.js |
| commitWork | 5721 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6006 | 1 | — | 0100-giac-1.js |
| keptStale | 6007 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6011 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6015 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6025 | 12 | — | 0100-giac-1.js |
| keepLine | 6037 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6078 | 20 | — | 0100-giac-1.js |
| releaseKept | 6100 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6132 | 1 | — | 0100-giac-1.js |
| keptCut | 6139 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6190 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6215 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6248 | 16 | — | 0100-giac-1.js |
| definitionKept | 6266 | 23 | — | 0100-giac-1.js |
| definitionMade | 6289 | 11 | — | 0100-giac-1.js |
| setInput | 6300 | 12 | — | 0100-giac-1.js |
| hasAns | 6318 | 1 | — | 0110-giac-2.js |
| ansResolved | 6319 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6340 | 7 | — | 0110-giac-2.js |
| announce | 6372 | 7 | — | 0110-giac-2.js |
| formBoxes | 6405 | 1 | — | 0110-giac-2.js |
| cfRow | 6407 | 1 | — | 0110-giac-2.js |
| cfCol | 6408 | 1 | — | 0110-giac-2.js |
| cfOp | 6409 | 1 | — | 0110-giac-2.js |
| cfBig | 6410 | 1 | — | 0110-giac-2.js |
| cfT | 6411 | 1 | — | 0110-giac-2.js |
| cfLbl | 6412 | 1 | — | 0110-giac-2.js |
| textWidth | 6512 | 1 | — | 0110-giac-2.js |
| cfTeX | 6514 | 1 | — | 0110-giac-2.js |
| renderTeX | 6515 | 4 | — | 0110-giac-2.js |
| scanBox | 6523 | 11 | — | 0110-giac-2.js |
| boxText | 6535 | 5 | — | 0110-giac-2.js |
| asUnknown | 6543 | 5 | — | 0110-giac-2.js |
| formUnknown | 6551 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6553 | 9 | — | 0110-giac-2.js |
| formVar | 6563 | 5 | — | 0110-giac-2.js |
| formValue | 6568 | 10 | — | 0110-giac-2.js |
| eqNames | 6579 | 4 | — | 0110-giac-2.js |
| countEq | 6583 | 1 | — | 0110-giac-2.js |
| formProblems | 6585 | 36 | — | 0110-giac-2.js |
| formMissing | 6622 | 9 | — | 0110-giac-2.js |
| openForm | 6632 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6755 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6817 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6841 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6891 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6895 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6930 | 7 | — | 0110-giac-2.js |
| showCellPos | 6937 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6942 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6971 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6981 | 1 | — | 0110-giac-2.js |
| buildEquations | 6982 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7016 | 2 | — | 0110-giac-2.js |
| removeEquation | 7018 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7029 | 6 | — | 0110-giac-2.js |
| eqSide | 7036 | 5 | — | 0110-giac-2.js |
| solveExpr | 7041 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7055 | 4 | — | 0110-giac-2.js |
| closeForm | 7059 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7071 | 4 | — | 0110-giac-2.js |
| focusBox | 7078 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7087 | 11 | — | 0110-giac-2.js |
| formEnter | 7101 | 17 | — | 0110-giac-2.js |
| formChanged | 7118 | 68 | — | 0110-giac-2.js |
| revealResult | 7190 | 14 | — | 0110-giac-2.js |
| formInsert | 7205 | 17 | — | 0110-giac-2.js |
| formCalculate | 7222 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7255 | 8 | — | 0110-giac-2.js |
| formRestore | 7263 | 8 | — | 0110-giac-2.js |
| formRemember | 7272 | 19 | — | 0110-giac-2.js |
| keepDraft | 7294 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7299 | 5 | — | 0110-giac-2.js |
| formStep | 7305 | 14 | — | 0110-giac-2.js |
| formClear | 7319 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7330 | 23 | — | 0110-giac-2.js |
| matrixCells | 7354 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7364 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7377 | 8 | — | 0110-giac-2.js |
| tableIn | 7394 | 18 | — | 0110-giac-2.js |
| splitRow | 7412 | 1 | — | 0110-giac-2.js |
| pasteValue | 7428 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7436 | 10 | — | 0110-giac-2.js |
| pastedValues | 7447 | 7 | — | 0110-giac-2.js |
| pastedCells | 7455 | 8 | — | 0110-giac-2.js |
| pasteText | 7465 | 6 | — | 0110-giac-2.js |
| clipApi | 7474 | 1 | — | 0110-giac-2.js |
| clipShow | 7477 | 4 | — | 0110-giac-2.js |
| clipLook | 7481 | 8 | — | 0110-giac-2.js |
| clipPaste | 7489 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7502 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7571 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7580 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7609 | 27 | — | 0110-giac-2.js |
| parseBlock | 7637 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7651 | 21 | — | 0110-giac-2.js |
| formPaste | 7672 | 28 | — | 0110-giac-2.js |
| splitTop | 7702 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7713 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7756 | 9 | — | 0110-giac-2.js |
| hasX | 7771 | 1 | — | 0110-giac-2.js |
| r6 | 7772 | 1 | — | 0110-giac-2.js |
| eqVars | 7773 | 4 | — | 0110-giac-2.js |
| formGraphable | 7777 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7797 | 12 | — | 0110-giac-2.js |
| around | 7809 | 1 | — | 0110-giac-2.js |
| pairText | 7810 | 1 | — | 0110-giac-2.js |
| formGraph | 7811 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7895 | 11 | — | 0120-giac-3.js |
| plotSystem | 7907 | 15 | — | 0120-giac-3.js |
| matrixRows | 7933 | 15 | — | 0120-giac-3.js |
| graphRoute | 7948 | 39 | — | 0120-giac-3.js |
| graphOf | 7987 | 23 | — | 0120-giac-3.js |
| graphLabel | 8011 | 2 | — | 0120-giac-3.js |
| plottable | 8018 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8027 | 1 | — | 0120-giac-3.js |
| beforeClose | 8029 | 4 | — | 0120-giac-3.js |
| selectBox | 8035 | 17 | — | 0120-giac-3.js |
| firstPart | 8054 | 1 | — | 0120-giac-3.js |
| referenceParts | 8068 | 1 | — | 0120-giac-3.js |
| referenceText | 8069 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8070 | 1 | — | 0120-giac-3.js |
| lineRefs | 8072 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8073 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8100 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8122 | 1 | — | 0120-giac-3.js |
| asValue | 8125 | 1 | — | 0120-giac-3.js |
| refsPut | 8127 | 23 | — | 0120-giac-3.js |
| putAns | 8156 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8167 | 1 | — | 0120-giac-3.js |
| isOwnName | 8178 | 1 | — | 0120-giac-3.js |
| ansApart | 8179 | 1 | — | 0120-giac-3.js |
| ansFixed | 8180 | 12 | — | 0120-giac-3.js |
| ansNot | 8192 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8206 | 1 | — | 0120-giac-3.js |
| hasConstant | 8239 | 4 | — | 0120-giac-3.js |
| rowValue | 8244 | 9 | — | 0120-giac-3.js |
| insertText | 8257 | 1 | — | 0120-giac-3.js |
| wrapValue | 8258 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8261 | 7 | — | 0120-giac-3.js |
| roundHowText | 8269 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8275 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8281 | 1 | — | 0120-giac-3.js |
| sureZeros | 8286 | 5 | — | 0120-giac-3.js |
| farFrom | 8292 | 8 | — | 0120-giac-3.js |
| halfUlp | 8301 | 1 | — | 0120-giac-3.js |
| keptValue | 8309 | 10 | — | 0120-giac-3.js |
| applyUnc | 8321 | 1 | — | 0120-giac-3.js |
| settlePM | 8326 | 1 | — | 0120-giac-3.js |
| settleUnc | 8331 | 23 | — | 0120-giac-3.js |
| pmRight | 8371 | 1 | — | 0120-giac-3.js |
| lossKind | 8372 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8387 | 1 | — | 0120-giac-3.js |
| lossFound | 8391 | 18 | — | 0120-giac-3.js |
| settleLoss | 8411 | 35 | — | 0120-giac-3.js |
| lossPreview | 8448 | 6 | — | 0120-giac-3.js |
| decParts | 8456 | 1 | — | 0120-giac-3.js |
| sigDigits | 8458 | 1 | — | 0120-giac-3.js |
| roundSig | 8460 | 1 | — | 0120-giac-3.js |
| decAgree | 8462 | 1 | — | 0120-giac-3.js |
| curPrecision | 8464 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8468 | 1 | — | 0120-giac-3.js |
| ansBack | 8484 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8502 | 1 | — | 0120-giac-3.js |
| bigGet | 8508 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8511 | 1 | — | 0120-giac-3.js |
| bigTried | 8512 | 1 | — | 0120-giac-3.js |
| hpGet | 8513 | 1 | — | 0120-giac-3.js |
| selUnc | 8517 | 5 | — | 0120-giac-3.js |
| lineUsable | 8523 | 1 | — | 0120-giac-3.js |
| refApprox | 8525 | 7 | — | 0120-giac-3.js |
| refineRefs | 8536 | 36 | — | 0120-giac-3.js |
| askExact | 8582 | 8 | — | 0120-giac-3.js |
| askValue | 8590 | 12 | — | 0120-giac-3.js |
| sameAsShown | 8604 | 23 | — | 0120-giac-3.js |
| knowSure | 8629 | 26 | — | 0120-giac-3.js |
| sureRefs | 8656 | 6 | — | 0120-giac-3.js |
| lineAgain | 8667 | 1 | — | 0120-giac-3.js |
| ungrouped | 8668 | 1 | — | 0120-giac-3.js |
| bigExact | 8669 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8710 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8722 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8728 | 4 | — | 0120-giac-3.js |
| insertResult | 8733 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8772 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8781 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8783 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8789 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8790 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8798 | 1 | — | 0120-giac-3.js |
| renderHistory | 8806 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8845 | 4 | — | 0120-giac-3.js |
| drawOlder | 8849 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8864 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8868 | 12 | — | 0120-giac-3.js |
| historyItem | 8881 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8944 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8970 | 16 | — | 0120-giac-3.js |
| oneItems | 8993 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8994 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8995 | 11 | — | 0120-giac-3.js |
| oneLines | 9006 | 14 | — | 0120-giac-3.js |
| edgeFade | 9022 | 6 | — | 0120-giac-3.js |
| fadeSel | 9032 | 1 | — | 0120-giac-3.js |
| fadesIn | 9033 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9046 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9058 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9089 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9141 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9142 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9150 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9185 | 1 | — | 0120-giac-3.js |
| historyMenu | 9186 | 93 | — | 0120-giac-3.js |
| functionOfX | 9282 | 8 | — | 0120-giac-3.js |
| outerParens | 9291 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9310 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9369 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9379 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9389 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9402 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9407 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9419 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9421 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9434 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9437 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9457 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9463 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9464 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9471 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9501 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9502 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9506 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9524 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9642 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9690 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9881 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9943 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9978 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9999 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11113 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11127 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11130 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11136 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11137 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11154 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11158 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11159 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11171 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11181 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11243 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11283 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11416 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11458 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11465 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11466 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11478 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11479 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11480 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11481 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11487 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11513 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11527 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11534 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11550 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11619 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11661 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11670 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11679 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11688 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11698 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11714 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11722 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11728 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11744 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11749 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11761 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11762 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11764 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11767 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11773 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11786 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11787 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11789 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11796 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11814 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11825 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11830 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11851 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11861 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11871 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11878 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11886 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11887 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11936 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11940 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11950 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11999 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12017 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12018 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12019 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12020 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12023 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12028 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12035 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12038 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12051 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12053 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12064 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12072 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12100 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12102 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12116 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12132 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12166 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12180 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12187 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12188 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12200 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12205 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12367 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12377 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12395 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12404 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12425 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12431 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12452 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12458 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12468 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12483 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12515 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12520 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12559 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12589 | 4 | — | 0150-a-line-of-the.js |
| layers | 12593 | 17 | — | 0150-a-line-of-the.js |
| panel | 12612 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12657 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12732 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12740 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12757 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12808 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12838 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12865 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12870 | 14 | — | 0160-examples.js |
| runStarter | 12884 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12894 | 1 | — | 0160-examples.js |
| useExample | 13036 | 4 | — | 0160-examples.js |
| openExamples | 13040 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13076 | 8 | — | 0170-catalogs.js |
| readCatalog | 13084 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13138 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13146 | 7 | — | 0170-catalogs.js |
| catName | 13194 | 1 | — | 0170-catalogs.js |
| openCatalog | 13356 | 68 | — | 0170-catalogs.js |
| localName | 13429 | 8 | — | 0170-catalogs.js |
| catalogRow | 13437 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13477 | 6 | — | 0170-catalogs.js |
| argSep | 13485 | 1 | — | 0170-catalogs.js |
| syntaxText | 13486 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13497 | 4 | — | 0170-catalogs.js |
| useItem | 13501 | 5 | — | 0170-catalogs.js |
| unitText | 13544 | 5 | — | 0170-catalogs.js |
| loadSugData | 13549 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13556 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13584 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13600 | 15 | — | 0170-catalogs.js |
| unitsIn | 13617 | 14 | — | 0170-catalogs.js |
| unitNote | 13631 | 1 | — | 0170-catalogs.js |
| conversionChips | 13661 | 13 | — | 0170-catalogs.js |
| nameChips | 13676 | 40 | — | 0170-catalogs.js |
| unitCategory | 13717 | 4 | — | 0170-catalogs.js |
| showSuggest | 13721 | 11 | — | 0170-catalogs.js |
| applySuggest | 13733 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13760 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13802 | 62 | — | 0170-catalogs.js |
| argContext | 13870 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13888 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13925 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13957 | 1 | — | 0180-plot.js |
| topParts | 13959 | 12 | — | 0180-plot.js |
| topEquals | 13972 | 9 | — | 0180-plot.js |
| polarText | 13982 | 1 | — | 0180-plot.js |
| lineItems | 13984 | 28 | — | 0180-plot.js |
| equal2dKey | 14016 | 1 | — | 0180-plot.js |
| equal2dFor | 14017 | 9 | — | 0180-plot.js |
| plotItems | 14026 | 7 | — | 0180-plot.js |
| itemDefines | 14036 | 1 | — | 0180-plot.js |
| boxKind | 14051 | 1 | — | 0180-plot.js |
| tRange | 14053 | 1 | — | 0180-plot.js |
| sampleCurve | 14055 | 28 | — | 0180-plot.js |
| marchCells | 14085 | 48 | — | 0180-plot.js |
| gridAxis | 14133 | 1 | — | 0180-plot.js |
| computeImplicit | 14135 | 50 | — | 0180-plot.js |
| implicitWindow | 14186 | 8 | — | 0180-plot.js |
| shownExpr | 14197 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14209 | 1 | — | 0190-sliders.js |
| fkLetters | 14212 | 4 | — | 0190-sliders.js |
| sliderLetters | 14216 | 10 | — | 0190-sliders.js |
| withSliders | 14227 | 4 | — | 0190-sliders.js |
| sliderOf | 14234 | 9 | — | 0190-sliders.js |
| sliderSet | 14243 | 5 | — | 0190-sliders.js |
| sliderValues | 14248 | 5 | — | 0190-sliders.js |
| sliderShown | 14253 | 1 | — | 0190-sliders.js |
| sliderBox | 14256 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14384 | 22 | — | 0190-sliders.js |
| sliderGif | 14408 | 39 | — | 0190-sliders.js |
| frameWithBand | 14448 | 12 | — | 0190-sliders.js |
| closedCurve | 14462 | 6 | — | 0190-sliders.js |
| selfCrossings | 14474 | 35 | — | 0190-sliders.js |
| crossesItself | 14509 | 40 | — | 0190-sliders.js |
| polarCover | 14558 | 42 | — | 0190-sliders.js |
| overlapShare | 14600 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14640 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14671 | 1 | — | 0190-sliders.js |
| curveValue | 14672 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14693 | 23 | — | 0190-sliders.js |
| computeCurves | 14716 | 12 | — | 0190-sliders.js |
| curvesBox | 14729 | 8 | — | 0190-sliders.js |
| drawCurves | 14737 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14757 | 10 | — | 0190-sliders.js |
| openPlot | 14767 | 213 | — | 0190-sliders.js |
| openPlotWith | 14988 | 30 | — | 0190-sliders.js |
| askEngine | 15023 | 4 | — | 0190-sliders.js |
| askNumber | 15032 | 4 | — | 0190-sliders.js |
| askText | 15038 | 1 | — | 0190-sliders.js |
| withoutC | 15042 | 8 | — | 0190-sliders.js |
| applyPending | 15051 | 45 | — | 0190-sliders.js |
| compute | 15096 | 98 | — | 0190-sliders.js |
| autoView | 15194 | 50 | — | 0190-sliders.js |
| ctlRoom | 15245 | 4 | — | 0190-sliders.js |
| withoutRoom | 15250 | 5 | — | 0190-sliders.js |
| gifRoom | 15256 | 5 | — | 0190-sliders.js |
| niceStep | 15261 | 6 | — | 0190-sliders.js |
| fmt | 15268 | 7 | — | 0190-sliders.js |
| gridValues | 15277 | 8 | — | 0190-sliders.js |
| viewOk | 15286 | 4 | — | 0190-sliders.js |
| draw | 15290 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15401 | 27 | — | 0190-sliders.js |
| shortValue | 15430 | 10 | — | 0190-sliders.js |
| zoom | 15440 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15471 | 134 | — | 0190-sliders.js |
| showPoint | 15605 | 22 | — | 0190-sliders.js |
| setItems | 15628 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15660 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15708 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15709 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15714 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15730 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15734 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15735 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15750 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15779 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15793 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15818 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15880 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15885 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15886 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15888 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15892 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 15904 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15918 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 15924 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15933 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15959 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15977 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16001 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16013 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16022 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16025 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16027 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16035 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16055 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16078 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16086 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16088 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16102 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16128 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16130 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16136 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16151 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16159 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16161 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16181 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16204 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16210 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16217 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16239 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16270 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16276 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16286 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16318 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16338 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16340 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16350 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16368 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16376 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16383 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16400 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16412 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16425 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16427 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16432 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16438 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16439 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16441 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16442 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16449 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16459 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16467 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16519 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16524 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16532 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16547 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16579 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16648 | 65 | — | 0230-area.js |
| syncAreaBox | 16714 | 8 | — | 0230-area.js |
| setAreaOpen | 16724 | 11 | — | 0230-area.js |
| revToggled | 16737 | 11 | — | 0230-area.js |
| revFailed | 16756 | 6 | — | 0230-area.js |
| revLit | 16762 | 1 | — | 0230-area.js |
| revTo3d | 16763 | 25 | — | 0230-area.js |
| revHint | 16790 | 13 | — | 0230-area.js |
| revReady | 16805 | 7 | — | 0230-area.js |
| buildShapes | 16816 | 27 | — | 0230-area.js |
| buildShapes2d | 16843 | 1 | — | 0230-area.js |
| drawShape2d | 16846 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16858 | 23 | — | 0230-area.js |
| areaG | 16881 | 1 | — | 0230-area.js |
| areaTyped | 16885 | 1 | — | 0230-area.js |
| areaPairChanged | 16886 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16958 | 16 | — | 0230-area.js |
| findCrossings | 16978 | 44 | — | 0230-area.js |
| crossingsOver | 17025 | 12 | — | 0230-area.js |
| niceNumber | 17039 | 14 | — | 0230-area.js |
| short | 17053 | 1 | — | 0230-area.js |
| splitRoots | 17055 | 8 | — | 0230-area.js |
| computeArea | 17066 | 12 | — | 0230-area.js |
| areaNotDrawn | 17079 | 10 | — | 0230-area.js |
| areaKey | 17090 | 4 | — | 0230-area.js |
| showAreaMode | 17094 | 7 | — | 0230-area.js |
| setAreaMode | 17101 | 11 | — | 0230-area.js |
| revealArea | 17113 | 9 | — | 0230-area.js |
| computeAreaOnly | 17123 | 95 | — | 0230-area.js |
| seriesY | 17220 | 11 | — | 0230-area.js |
| drawArea | 17231 | 88 | — | 0230-area.js |
| fmtK | 17320 | 5 | — | 0230-area.js |
| revState | 17326 | 4 | — | 0230-area.js |
| revUndoable | 17330 | 12 | — | 0230-area.js |
| revRestore | 17342 | 7 | — | 0230-area.js |
| revOpen | 17350 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17369 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17370 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17372 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17377 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17389 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17392 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17405 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17420 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17469 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17476 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17483 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17494 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17517 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17538 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17552 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17562 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17566 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17621 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17623 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17769 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17796 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17887 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18033 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18065 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18078 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18094 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18095 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18097 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18109 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18122 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18129 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18133 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18144 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18350 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18367 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18533 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18551 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18554 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18578 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18598 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18605 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18630 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18643 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18709 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18822 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18857 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18870 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18900 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18922 | 1 | — | 0260-volume.js |
| shapeTo3d | 18924 | 7 | — | 0260-volume.js |
| buildVolume3d | 18931 | 146 | — | 0260-volume.js |
| volumeAuto | 19079 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19091 | 7 | — | 0260-volume.js |
| drawSphere | 19100 | 26 | — | 0260-volume.js |
| clearVolume | 19127 | 8 | — | 0260-volume.js |
| setVolumeShade | 19137 | 15 | — | 0260-volume.js |
| solidNow | 19160 | 7 | — | 0260-volume.js |
| showSolidValues | 19167 | 17 | — | 0260-volume.js |
| solidRefresh | 19185 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19190 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19197 | 30 | — | 0260-volume.js |
| volumeSetup | 19228 | 10 | — | 0260-volume.js |
| realRegion | 19248 | 10 | — | 0260-volume.js |
| findRealRegion | 19258 | 58 | — | 0260-volume.js |
| signChanges | 19317 | 9 | — | 0260-volume.js |
| polar | 19326 | 1 | — | 0260-volume.js |
| regionExpr | 19329 | 6 | — | 0260-volume.js |
| regionNumeric | 19337 | 10 | — | 0260-volume.js |
| regionDigits | 19348 | 1 | — | 0260-volume.js |
| regionExact | 19354 | 1 | — | 0260-volume.js |
| regionIntegral | 19357 | 8 | — | 0260-volume.js |
| aboutValue | 19366 | 1 | — | 0260-volume.js |
| computeVolume | 19369 | 32 | — | 0260-volume.js |
| encOffer | 19404 | 9 | — | 0260-volume.js |
| computeSurface | 19415 | 71 | — | 0260-volume.js |
| encD | 19509 | 1 | — | 0260-volume.js |
| encGrid | 19511 | 5 | — | 0260-volume.js |
| encParts | 19517 | 22 | — | 0260-volume.js |
| encEdge | 19541 | 14 | — | 0260-volume.js |
| nearSimples | 19556 | 12 | — | 0260-volume.js |
| nearSimple | 19568 | 1 | — | 0260-volume.js |
| shiftSq | 19570 | 1 | — | 0260-volume.js |
| encValues | 19572 | 1 | — | 0260-volume.js |
| encRound | 19574 | 39 | — | 0260-volume.js |
| encRect | 19615 | 33 | — | 0260-volume.js |
| encSum | 19650 | 28 | — | 0260-volume.js |
| encNumeric | 19680 | 6 | — | 0260-volume.js |
| encText | 19687 | 12 | — | 0260-volume.js |
| encExpr | 19701 | 13 | — | 0260-volume.js |
| encIntegral | 19716 | 20 | — | 0260-volume.js |
| encRegion | 19739 | 34 | — | 0260-volume.js |
| computeEnclosed | 19774 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19864 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19865 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19878 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19890 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19911 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19913 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20013 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20086 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20103 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20103 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20105 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20113 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20128 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20136 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20142 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20177 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20187 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20199 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20283 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20289 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20298 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20377 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20379 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20388 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20413 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20444 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20510 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20530 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20543 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20554 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20555 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20561 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20619 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20620 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20620 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20621 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20622 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20623 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20624 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20661 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20675 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20676 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20682 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20706 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20715 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20750 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20757 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20760 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20767 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20785 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20792 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20820 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20827 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20832 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20833 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21023 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21036 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21086 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21094 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21110 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21144 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21162 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21163 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21170 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21176 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21188 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21193 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21208 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21227 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21248 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21298 | 10 | — | 0290-3d-plot-1.js |
| labText | 21309 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21312 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21313 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21324 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21339 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21344 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21363 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21378 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21407 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21409 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21411 | 1 | — | 0290-3d-plot-1.js |
| digits | 21413 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21423 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21427 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21434 | 29 | — | 0290-3d-plot-1.js |
| digText | 21464 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21473 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21475 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21477 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21481 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21493 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21573 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21582 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21598 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21605 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21778 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21805 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21834 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21855 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21867 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21880 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21893 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21951 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21954 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21983 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22061 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22092 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22133 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22178 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22185 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22191 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22200 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22205 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22211 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22212 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22213 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22217 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22218 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22219 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22227 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22279 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22303 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22360 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22390 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22423 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22447 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22454 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22513 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22520 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22731 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22750 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22793 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22796 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22797 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22799 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22803 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22809 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22924 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22973 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22993 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23128 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23141 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23198 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23319 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23484 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23527 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23728 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23749 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23751 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23762 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23781 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23812 | 1 | — | 0310-3d-plot-3.js |
| pp | 23814 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23817 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23824 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23834 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23841 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23879 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23919 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23927 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23934 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23964 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23966 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23973 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23990 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24004 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24079 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24194 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24264 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24293 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24346 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24371 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24430 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24442 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24694 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24698 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25485 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25498 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25519 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25550 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25770 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25771 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25773 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25782 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25783 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25785 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25788 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25789 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25795 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25806 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25807 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25820 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25853 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25867 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25887 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25910 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25934 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25954 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25971 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25976 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25982 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25996 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25997 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26014 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26040 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26054 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26078 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26091 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26118 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26661 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26667 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26671 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26672 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26673 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26679 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26698 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26756 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26760 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26766 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26774 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26787 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26992 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27049 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27052 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27055 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27056 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27057 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27083 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27090 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27102 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27111 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27131 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27154 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27160 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27164 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27183 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27221 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27265 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27299 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27301 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27302 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27308 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27310 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27322 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27335 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27347 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27358 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27377 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27390 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27412 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27419 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27431 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27436 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27481 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27509 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27524 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27572 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27820 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27845 | 14 | — | 0380-user-definitions.js |
| noteNames | 27860 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27879 | 8 | — | 0380-user-definitions.js |
| noArgument | 27888 | 1 | — | 0380-user-definitions.js |
| savedForm | 27890 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27895 | 30 | — | 0380-user-definitions.js |
| renameDef | 27929 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27940 | 5 | — | 0380-user-definitions.js |
| defsNow | 27978 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27984 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28000 | 1 | — | 0380-user-definitions.js |
| openDefs | 28001 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28156 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28164 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28183 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28211 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28221 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28222 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28231 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28242 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28252 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28296 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28317 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28329 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28342 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28355 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28356 | 28 | — | 0400-history-search-selection.js |
| selKey | 28389 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28390 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28414 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28439 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28447 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28476 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28484 | 12 | — | 0400-history-search-selection.js |
| selMore | 28496 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28569 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28574 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28586 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28587 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28603 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28612 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28642 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28656 | 7 | — | 0410-memory-keys.js |
| showMemory | 28663 | 10 | — | 0410-memory-keys.js |
| memOp | 28679 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28698 | 1 | — | 0410-memory-keys.js |
| memRecall | 28707 | 3 | — | 0410-memory-keys.js |
| memAdd | 28712 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28782 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28796 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28813 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28818 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28835 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28845 | 5 | — | 0420-what-is-new.js |
| CARDS | 28852 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28860 | 5 | — | 0420-what-is-new.js |
| closeNews | 28867 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28868 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28912 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28935 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28936 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28939 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28950 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28952 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28981 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28991 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28996 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29005 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29055 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29057 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29073 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29083 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29093 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29101 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29103 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29124 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29146 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29164 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29173 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29190 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29193 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29199 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29208 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29218 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29229 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29254 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29258 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29265 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29286 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29287 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29301 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29307 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29313 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29328 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29432 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29439 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29467 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29473 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29482 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29489 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29496 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29498 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29504 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29509 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29514 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29515 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29516 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29525 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29530 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29541 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29548 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29572 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29575 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29592 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29623 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29630 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29633 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29636 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29640 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29651 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29670 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29892 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29909 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29911 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29919 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29923 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29930 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29939 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29946 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29953 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 29976 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29977 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29981 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29993 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30007 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30069 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30102 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30189 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30202 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30239 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30241 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30243 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30246 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30253 | 1 | — | 0440-everyday-calculations.js |
| grown | 30256 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30258 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30337 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30339 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30378 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30385 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30387 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30388 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30390 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30390 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30392 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30394 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30397 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30401 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30401 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30403 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30404 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30405 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30407 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30409 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30422 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30426 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30427 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30431 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30490 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30500 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30510 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30608 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30682 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30731 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30808 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30852 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30862 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30922 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30929 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30931 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30951 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30952 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30953 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30955 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30958 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30959 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31005 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31020 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31024 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31030 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31036 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31083 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31099 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31101 | 5 | — | 0460-statistics-1.js |
| statNum | 31107 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31122 | 5 | — | 0460-statistics-1.js |
| statVal | 31131 | 4 | — | 0460-statistics-1.js |
| statPlain | 31143 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31154 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31166 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31178 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31191 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31198 | 4 | — | 0460-statistics-1.js |
| statMedian | 31208 | 1 | — | 0460-statistics-1.js |
| statSum | 31212 | 5 | — | 0460-statistics-1.js |
| statOne | 31218 | 17 | — | 0460-statistics-1.js |
| allSame | 31238 | 1 | — | 0460-statistics-1.js |
| statLine | 31241 | 17 | — | 0460-statistics-1.js |
| statR2 | 31260 | 10 | — | 0460-statistics-1.js |
| statModels | 31271 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31388 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31402 | 1 | — | 0460-statistics-1.js |
| notePut | 31403 | 1 | — | 0460-statistics-1.js |
| noteSum | 31404 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31405 | 21 | — | 0460-statistics-1.js |
| slipKey | 31454 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31456 | 155 | — | 0460-statistics-1.js |
| importDecode | 31626 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31644 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31665 | 7 | — | 0460-statistics-1.js |
| importParse | 31673 | 33 | — | 0460-statistics-1.js |
| importFailText | 31706 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31719 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31734 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31810 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31834 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31840 | 2 | — | 0460-statistics-1.js |
| noteWord | 31844 | 1 | — | 0460-statistics-1.js |
| noteUses | 31846 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31860 | 684 | statImport | 0460-statistics-1.js |
| statLgamma | 32549 | 9 | — | 0470-statistics-2.js |
| DISTS | 32559 | 7 | — | 0470-statistics-2.js |
| distCheck | 32568 | 7 | — | 0470-statistics-2.js |
| distPdf | 32576 | 14 | — | 0470-statistics-2.js |
| distMoments | 32611 | 7 | — | 0470-statistics-2.js |
| distRange | 32618 | 8 | — | 0470-statistics-2.js |
| distExpr | 32632 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32649 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32692 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32720 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32736 | 8 | — | 0470-statistics-2.js |
| tickNum | 32744 | 1 | — | 0470-statistics-2.js |
| binStep | 32748 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32759 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32761 | 1 | — | 0470-statistics-2.js |
| statsNow | 32767 | 1 | — | 0470-statistics-2.js |
| statsWith | 32774 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32786 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32809 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32823 | 747 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33574 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33580 | 5 | — | 0470-statistics-2.js |
| unitKind | 33595 | 1 | — | 0470-statistics-2.js |
| convUnits | 33598 | 1 | — | 0470-statistics-2.js |
| unitShort | 33600 | 1 | — | 0470-statistics-2.js |
| unitName | 33602 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33604 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33605 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33607 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33609 | 4 | — | 0470-statistics-2.js |
| plainText | 33619 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33621 | 6 | — | 0470-statistics-2.js |
| currencySign | 33628 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33635 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33637 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33640 | 1 | — | 0470-statistics-2.js |
| unitParts | 33642 | 12 | — | 0470-statistics-2.js |
| unitWords | 33655 | 1 | — | 0470-statistics-2.js |
| unitFind | 33657 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33679 | 33 | — | 0470-statistics-2.js |
| openConverter | 33714 | 5 | — | 0470-statistics-2.js |
| convertPane | 33726 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33733 | 255 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34194 | 1 | — | 0480-tools-1.js |
| toolMatches | 34195 | 6 | — | 0480-tools-1.js |
| toolTexts | 34206 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34219 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34228 | 4 | — | 0480-tools-1.js |
| toolMoment | 34237 | 1 | — | 0480-tools-1.js |
| toolCopy | 34238 | 1 | — | 0480-tools-1.js |
| toolKeep | 34239 | 1 | — | 0480-tools-1.js |
| toolMemo | 34241 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34242 | 1 | — | 0480-tools-1.js |
| itApi | 34243 | 8 | — | 0480-tools-1.js |
| loadCAD | 34252 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34258 | 4 | — | 0480-tools-1.js |
| cadApi | 34262 | 12 | — | 0480-tools-1.js |
| openCAD | 34274 | 4 | — | 0480-tools-1.js |
| pickCad | 34280 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34305 | 8 | — | 0480-tools-1.js |
| cadArrived | 34313 | 26 | — | 0480-tools-1.js |
| loadAR | 34340 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34343 | 4 | — | 0480-tools-1.js |
| arApi | 34349 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34356 | 3 | — | 0480-tools-1.js |
| loadTech | 34362 | 4 | — | 0480-tools-1.js |
| jsonOf | 34366 | 1 | — | 0480-tools-1.js |
| techApi | 34367 | 23 | — | 0480-tools-1.js |
| openTech | 34390 | 3 | — | 0480-tools-1.js |
| openToolLine | 34394 | 1 | — | 0480-tools-1.js |
| itKindOf | 34399 | 17 | — | 0480-tools-1.js |
| itWork | 34416 | 4 | — | 0480-tools-1.js |
| itPreview | 34421 | 8 | — | 0480-tools-1.js |
| itCommit | 34430 | 13 | — | 0480-tools-1.js |
| updateItBand | 34446 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34462 | 3 | — | 0480-tools-1.js |
| useTool | 34465 | 11 | — | 0480-tools-1.js |
| toolRow | 34476 | 5 | — | 0480-tools-1.js |
| openTools | 34481 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34547 | 2 | — | 0480-tools-1.js |
| PV | 34550 | 23 | — | 0480-tools-1.js |
| PHYS | 34575 | 146 | — | 0480-tools-1.js |
| sigDigits | 34722 | 8 | — | 0480-tools-1.js |
| sigRound | 34734 | 17 | — | 0480-tools-1.js |
| unitShow | 34752 | 1 | — | 0480-tools-1.js |
| supNum | 34753 | 1 | — | 0480-tools-1.js |
| unitDim | 34756 | 8 | — | 0480-tools-1.js |
| closedExpr | 34767 | 1 | — | 0480-tools-1.js |
| physValue | 34768 | 16 | — | 0480-tools-1.js |
| physParse | 34785 | 6 | — | 0480-tools-1.js |
| physAsk | 34804 | 1 | — | 0480-tools-1.js |
| physGate | 34806 | 21 | — | 0480-tools-1.js |
| physSolve | 34827 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34879 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35076 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35077 | 1 | — | 0480-tools-1.js |
| prRng | 35080 | 5 | — | 0480-tools-1.js |
| prGcd | 35085 | 1 | — | 0480-tools-1.js |
| prQ | 35086 | 1 | — | 0480-tools-1.js |
| prQtext | 35087 | 1 | — | 0480-tools-1.js |
| prPoly | 35090 | 9 | — | 0480-tools-1.js |
| prMake | 35100 | 75 | — | 0480-tools-1.js |
| prSteps | 35176 | 1 | — | 0480-tools-1.js |
| prAsk | 35177 | 6 | — | 0480-tools-1.js |
| prAnswer | 35184 | 8 | — | 0480-tools-1.js |
| prParts | 35193 | 7 | — | 0480-tools-1.js |
| prJudge | 35201 | 23 | — | 0480-tools-1.js |
| prHint | 35225 | 11 | — | 0480-tools-1.js |
| prRedo | 35236 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35237 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35238 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35242 | 2 | — | 0480-tools-1.js |
| prIsIT | 35244 | 1 | — | 0480-tools-1.js |
| prSub | 35245 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35246 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35247 | 76 | — | 0480-tools-1.js |
| prAskIT | 35323 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35349 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35361 | 18 | — | 0480-tools-1.js |
| prHintIT | 35380 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35408 | 32 | — | 0480-tools-1.js |
| itGoName | 35556 | 6 | — | 0490-tools-2.js |
| itGo | 35562 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35567 | 23 | — | 0490-tools-2.js |
| openITIndex | 35590 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35604 | 13 | — | 0490-tools-2.js |
| prPrint | 35617 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35627 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35737 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35821 | 1 | — | 0490-tools-2.js |
| cardOf | 35830 | 1 | — | 0490-tools-2.js |
| levelName | 35831 | 1 | — | 0490-tools-2.js |
| openLearn | 35832 | 30 | — | 0490-tools-2.js |
| cardGraph | 35863 | 37 | — | 0490-tools-2.js |
| cardExample | 35904 | 18 | — | 0490-tools-2.js |
| cardSection | 35922 | 1 | — | 0490-tools-2.js |
| symLearned | 35939 | 1 | — | 0490-tools-2.js |
| symDictInto | 35940 | 25 | — | 0490-tools-2.js |
| symExample | 35969 | 7 | — | 0490-tools-2.js |
| symSlider | 35977 | 28 | — | 0490-tools-2.js |
| openSymCard | 36006 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36033 | 33 | — | 0490-tools-2.js |
| openCard | 36067 | 34 | — | 0490-tools-2.js |
| autoArgs | 36102 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36103 | 27 | — | 0490-tools-2.js |
| keyWhere | 36134 | 8 | — | 0490-tools-2.js |
| howShown | 36142 | 1 | — | 0490-tools-2.js |
| howGo | 36143 | 1 | — | 0490-tools-2.js |
| howRow | 36144 | 9 | — | 0490-tools-2.js |
| cardForLine | 36154 | 24 | — | 0490-tools-2.js |
| cardKeys | 36179 | 1 | — | 0490-tools-2.js |
| cardHow | 36184 | 7 | — | 0490-tools-2.js |
| lsE | 36192 | 1 | — | 0490-tools-2.js |
| lsS | 36193 | 1 | — | 0490-tools-2.js |
| ownText | 36195 | 1 | — | 0490-tools-2.js |
| lessonFill | 36206 | 10 | — | 0490-tools-2.js |
| prHow | 36218 | 1 | — | 0490-tools-2.js |
| unitSheet | 36221 | 10 | — | 0490-tools-2.js |
| newestLine | 36234 | 1 | — | 0490-tools-2.js |
| openToolId | 36235 | 1 | — | 0490-tools-2.js |
| open3dTry | 36236 | 7 | — | 0490-tools-2.js |
| needLine | 36243 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36244 | 36 | — | 0490-tools-2.js |
| openAppCard | 36280 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36299 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36304 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36312 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36324 | 8 | — | 0500-lists.js |
| openLists | 36332 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36356 | 2 | — | 0510-result-actions.js |
| copyActs | 36358 | 1 | — | 0510-result-actions.js |
| valueSheet | 36359 | 6 | — | 0510-result-actions.js |
| resultSheet | 36373 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36386 | 7 | — | 0510-result-actions.js |
| keepResult | 36401 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36411 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36587 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36795 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36837 | 1 | — | 0520-settings.js |
| updateChips | 36838 | 12 | — | 0520-settings.js |
| fitBar | 36858 | 6 | — | 0520-settings.js |
| fitEntry | 36883 | 27 | — | 0520-settings.js |
| fieldInSight | 36912 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36922 | 10 | — | 0520-settings.js |
| precisionOther | 36933 | 6 | — | 0520-settings.js |
| cycle | 36939 | 7 | — | 0520-settings.js |
| quickNow | 36950 | 1 | — | 0520-settings.js |
| quickSheet | 36951 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36973 | 6 | — | 0520-settings.js |
| saveSettings | 36984 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37002 | 5 | — | 0530-about.js |
| shareApp | 37008 | 6 | — | 0530-about.js |
| sendFeedback | 37016 | 9 | — | 0530-about.js |
| openAbout | 37025 | 51 | — | 0530-about.js |
| loadLicenses | 37077 | 10 | — | 0530-about.js |
| openLicenses | 37087 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37116 | 1 | — | 0540-pro.js |
| proPrompt | 37122 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37159 | 5 | — | 0540-pro.js |
| openTerms | 37167 | 1 | — | 0540-pro.js |
| cautionLine | 37173 | 4 | — | 0540-pro.js |
| joinSentences | 37178 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37183 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37195 | 1 | — | 0540-pro.js |
| PRO_LINE | 37197 | 24 | — | 0540-pro.js |
| PRO_INFO | 37222 | 32 | — | 0540-pro.js |
| proFeatures | 37258 | 7 | — | 0540-pro.js |
| proIco | 37288 | 6 | — | 0540-pro.js |
| freeFeatures | 37295 | 6 | — | 0540-pro.js |
| openPro | 37301 | 7 | — | 0540-pro.js |
| proStrip | 37312 | 18 | — | 0540-pro.js |
| fillPro | 37330 | 78 | — | 0540-pro.js |
| buyPro | 37408 | 4 | — | 0540-pro.js |
| restorePro | 37412 | 5 | — | 0540-pro.js |
| proChanged | 37418 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37434 | 30 | — | 0550-export.js |
| plainNumber | 37469 | 4 | — | 0550-export.js |
| clearHistImport | 37481 | 4 | histImport | 0550-export.js |
| importHistory | 37485 | 6 | histImport | 0550-export.js |
| csvContext | 37506 | 6 | — | 0550-export.js |
| readContext | 37512 | 13 | — | 0550-export.js |
| mapSnapshot | 37525 | 1 | — | 0550-export.js |
| fitFormOk | 37530 | 1 | — | 0550-export.js |
| histArith | 37531 | 1 | — | 0550-export.js |
| histValueOk | 37532 | 1 | — | 0550-export.js |
| saysExact | 37535 | 1 | — | 0550-export.js |
| keptValueOk | 37536 | 1 | — | 0550-export.js |
| histDec | 37544 | 1 | — | 0550-export.js |
| histKindCell | 37552 | 1 | — | 0550-export.js |
| histValueCell | 37560 | 1 | — | 0550-export.js |
| histSolFits | 37563 | 9 | — | 0550-export.js |
| histValueFits | 37575 | 21 | — | 0550-export.js |
| histToolFromFile | 37600 | 15 | — | 0550-export.js |
| exprForm | 37619 | 1 | — | 0550-export.js |
| histKeyExpr | 37620 | 1 | — | 0550-export.js |
| histFromComma | 37622 | 7 | — | 0550-export.js |
| histFromFile | 37633 | 6 | — | 0550-export.js |
| histExprFromFile | 37642 | 4 | — | 0550-export.js |
| histMinute | 37648 | 1 | — | 0550-export.js |
| histFileSame | 37661 | 23 | — | 0550-export.js |
| histAnswerKey | 37687 | 6 | — | 0550-export.js |
| histSameLine | 37696 | 2 | — | 0550-export.js |
| renumberRead | 37702 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37717 | 6 | — | 0550-export.js |
| parseHistoryFile | 37724 | 94 | — | 0550-export.js |
| histCsvKey | 37843 | 1 | — | 0550-export.js |
| readHistoryFile | 37852 | 85 | histPinned | 0550-export.js |
| historyFileText | 37941 | 1 | — | 0550-export.js |
| exportHistory | 37944 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37968 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37973 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37981 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37991 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37997 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38006 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38024 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38054 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38077 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38089 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38100 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38138 | 7 | — | 0570-back-pause.js |
| resetKeys | 38149 | 5 | — | 0570-back-pause.js |
| resetSheet | 38154 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38179 | 12 | — | 0570-back-pause.js |
| undoReady | 38193 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38197 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38199 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38202 | 7 | — | 0570-back-pause.js |
| resetAll | 38209 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38239 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38248 | 23 | — | 0570-back-pause.js |
| defsOf | 38271 | 1 | — | 0570-back-pause.js |
| namesGone | 38273 | 10 | — | 0570-back-pause.js |
| putBackLater | 38286 | 7 | — | 0570-back-pause.js |
| lostSheet | 38295 | 10 | — | 0570-back-pause.js |
| resetUndo | 38305 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38366 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38375 | 4 | — | 0570-back-pause.js |
| plainObj | 38379 | 1 | — | 0570-back-pause.js |
| keptInner | 38381 | 1 | — | 0570-back-pause.js |
| nameOk | 38383 | 1 | — | 0570-back-pause.js |
| textOk | 38384 | 1 | — | 0570-back-pause.js |
| defVarOk | 38385 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38386 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38389 | 2 | — | 0570-back-pause.js |
| backupValue | 38392 | 57 | — | 0570-back-pause.js |
| backupCheck | 38452 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38501 | 4 | — | 0570-back-pause.js |
| utf8Size | 38526 | 10 | — | 0570-back-pause.js |
| megabytes | 38536 | 1 | — | 0570-back-pause.js |
| groupedInt | 38537 | 1 | — | 0570-back-pause.js |
| backupOver | 38539 | 35 | — | 0570-back-pause.js |
| backupData | 38575 | 24 | — | 0570-back-pause.js |
| backupExport | 38599 | 31 | — | 0570-back-pause.js |
| backupSaved | 38631 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38645 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38663 | 13 | — | 0570-back-pause.js |
| backupArrived | 38677 | 7 | — | 0570-back-pause.js |
| backupSheet | 38685 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38715 | 1 | — | 0570-back-pause.js |
| defineEach | 38717 | 13 | — | 0570-back-pause.js |
| backupApply | 38730 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38781 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38782 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38815 | 3 | — | 0580-boot.js |
| activeSkin | 38818 | 1 | — | 0580-boot.js |
| skinFace | 38820 | 6 | — | 0580-boot.js |
| openSettingAt | 38827 | 8 | — | 0580-boot.js |
| openThemes | 38836 | 5 | — | 0580-boot.js |
| closeSkinTip | 38846 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38847 | 21 | skinTip | 0580-boot.js |
| tellBars | 38871 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38881 | 7 | — | 0580-boot.js |
| addKeyHint | 38889 | 4 | — | 0580-boot.js |
| syncKeyHints | 38893 | 6 | — | 0580-boot.js |
| fitKeyHints | 38901 | 13 | — | 0580-boot.js |
| applyTheme | 38915 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38946 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38971 | 19 | — | 0580-boot.js |
| chooseLanguage | 38993 | 5 | — | 0580-boot.js |
| langAutoLabel | 38999 | 5 | — | 0580-boot.js |
| langAutoNote | 39004 | 1 | — | 0580-boot.js |
| setLanguage | 39005 | 25 | — | 0580-boot.js |
| boot | 39054 | 29 | — | 0580-boot.js |
| startupMark | 39088 | 8 | — | 0580-boot.js |
| startEngine | 39096 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
