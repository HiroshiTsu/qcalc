# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,168、ページの関数の一番上の関数 1,799、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24707 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32832 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31869 | 684 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26127 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5730 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33742 | 255 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24451 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27581 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29679 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14776 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36596 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18153 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26796 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23536 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9699 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20842 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34888 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22529 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21614 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18376 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12214 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23328 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31465 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28010 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18940 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34584 | 146 | tools | 0480-tools-1.js |
| revShells | 17632 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17896 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5040 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15480 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12384 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1872 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2867 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1694 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11441 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1879 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2372 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28191 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8814 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2834 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28304 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31741 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1876 | 57 | 2 | keepLine, releaseKept |
| histSel | 1854 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1881 | 8 | 2 | liveCell, liveCellOff |
| page | 2163 | 8 | 2 | setPage, settingsChanged |
| sugData | 13526 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1856 | 5 | 2 | memAdd, memOp |
| backupTip | 38789 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1854 | 4 | 2 | closeNews, showNews |
| fromBand | 1882 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5659 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5659 | 3 | 2 | commit, commitWork |
| skinTip | 38854 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1854 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1881 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1952 | 2 | 2 | autoFold, foldKeys |
| refitT | 852 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 936 | 1 | 2 | openSettings, saveSettings |
| livePending | 1880 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3587 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5659 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12873 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13526 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37487 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38097 | 1 | 2 | fileSaved, saveText |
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
| digitsSeen | 29101 | 4 | 1 | digitsMark |
| histReveal | 1885 | 3 | 1 | revealHistLine |
| pinch | 2012 | 3 | 1 | bindPinch |
| engineName | 37001 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1880 | 2 | 1 | showPreview |
| progEl | 2544 | 2 | 1 | progBand |
| rpnEl | 2744 | 2 | 1 | rpnPaint |
| previewTimer | 3587 | 2 | 1 | exprChanged |
| busyTimer | 5659 | 2 | 1 | commitWork |
| flashTimer | 6023 | 2 | 1 | flashRecorded |
| iRad | 15891 | 2 | 1 | computeCurveSolid |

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
| typedAgain | 4010 | 5 | — | 0090-elements-2.js |
| copyResultText | 4015 | 5 | — | 0090-elements-2.js |
| latexOf | 4023 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4057 | 20 | — | 0090-elements-2.js |
| ungroupText | 4079 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4085 | 4 | — | 0090-elements-2.js |
| resultText | 4089 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4100 | 40 | — | 0090-elements-2.js |
| supText | 4153 | 1 | — | 0090-elements-2.js |
| topApprox | 4155 | 13 | — | 0090-elements-2.js |
| answerWords | 4171 | 6 | — | 0090-elements-2.js |
| resultLines | 4178 | 7 | — | 0090-elements-2.js |
| hasUnits | 4186 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4194 | 7 | — | 0090-elements-2.js |
| numberNodes | 4204 | 41 | — | 0090-elements-2.js |
| plainInto | 4246 | 14 | — | 0090-elements-2.js |
| groupText | 4266 | 14 | — | 0090-elements-2.js |
| mathWords | 4284 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4348 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4379 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4416 | 7 | — | 0090-elements-2.js |
| showResult | 4423 | 20 | — | 0090-elements-2.js |
| showReply | 4443 | 1 | — | 0090-elements-2.js |
| fitLines | 4446 | 34 | — | 0090-elements-2.js |
| isMathWord | 4483 | 1 | — | 0090-elements-2.js |
| mathResult | 4486 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4697 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4698 | 6 | — | 0090-elements-2.js |
| argName | 4784 | 8 | — | 0090-elements-2.js |
| argNames | 4792 | 1 | — | 0090-elements-2.js |
| kindText | 4793 | 7 | — | 0090-elements-2.js |
| localMessage | 4802 | 16 | — | 0090-elements-2.js |
| sayable | 4826 | 1 | — | 0090-elements-2.js |
| POLE | 4827 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4828 | 1 | — | 0090-elements-2.js |
| typedCall | 4830 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4834 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4845 | 1 | — | 0100-giac-1.js |
| casKind | 4849 | 4 | — | 0100-giac-1.js |
| lateReply | 4853 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4855 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4868 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4869 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4879 | 7 | — | 0100-giac-1.js |
| casHint | 4887 | 13 | — | 0100-giac-1.js |
| casLoad | 4903 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4907 | 9 | — | 0100-giac-1.js |
| casFailText | 4918 | 1 | — | 0100-giac-1.js |
| casPlain | 4925 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4926 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4931 | 6 | — | 0100-giac-1.js |
| casChecks | 4940 | 1 | — | 0100-giac-1.js |
| casSame | 4941 | 1 | — | 0100-giac-1.js |
| casClose | 4941 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4942 | 1 | — | 0100-giac-1.js |
| casCheck | 4942 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4949 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4979 | 21 | — | 0100-giac-1.js |
| casAngled | 5005 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5011 | 16 | — | 0100-giac-1.js |
| casSigned | 5030 | 9 | — | 0100-giac-1.js |
| casTry | 5040 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5188 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5211 | 64 | — | 0100-giac-1.js |
| whyNone | 5276 | 6 | — | 0100-giac-1.js |
| topArgs | 5283 | 10 | — | 0100-giac-1.js |
| orderNote | 5295 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5298 | 1 | — | 0100-giac-1.js |
| engineForm | 5299 | 1 | — | 0100-giac-1.js |
| exactAgain | 5310 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5321 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5359 | 15 | — | 0100-giac-1.js |
| quantityName | 5374 | 1 | — | 0100-giac-1.js |
| dimText | 5376 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5388 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5398 | 11 | — | 0100-giac-1.js |
| targetOf | 5410 | 19 | — | 0100-giac-1.js |
| dimSum | 5430 | 1 | — | 0100-giac-1.js |
| powersOf | 5431 | 1 | — | 0100-giac-1.js |
| sourceOf | 5433 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5452 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5453 | 1 | — | 0100-giac-1.js |
| otherKind | 5454 | 1 | — | 0100-giac-1.js |
| nearKind | 5457 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5509 | 25 | — | 0100-giac-1.js |
| showPreview | 5542 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5554 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5555 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5556 | 39 | — | 0100-giac-1.js |
| inchHint | 5598 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5612 | 1 | — | 0100-giac-1.js |
| symbolNote | 5615 | 21 | — | 0100-giac-1.js |
| inNote | 5637 | 4 | — | 0100-giac-1.js |
| inchNote | 5641 | 10 | — | 0100-giac-1.js |
| cutMessage | 5652 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5674 | 1 | — | 0100-giac-1.js |
| fieldStep | 5675 | 1 | — | 0100-giac-1.js |
| later | 5676 | 1 | — | 0100-giac-1.js |
| waits | 5677 | 1 | — | 0100-giac-1.js |
| commit | 5698 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5717 | 7 | — | 0100-giac-1.js |
| exactCame | 5727 | 3 | — | 0100-giac-1.js |
| commitWork | 5730 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6015 | 1 | — | 0100-giac-1.js |
| keptStale | 6016 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6020 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6024 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6034 | 12 | — | 0100-giac-1.js |
| keepLine | 6046 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6087 | 20 | — | 0100-giac-1.js |
| releaseKept | 6109 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6141 | 1 | — | 0100-giac-1.js |
| keptCut | 6148 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6199 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6224 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6257 | 16 | — | 0100-giac-1.js |
| definitionKept | 6275 | 23 | — | 0100-giac-1.js |
| definitionMade | 6298 | 11 | — | 0100-giac-1.js |
| setInput | 6309 | 12 | — | 0100-giac-1.js |
| hasAns | 6327 | 1 | — | 0110-giac-2.js |
| ansResolved | 6328 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6349 | 7 | — | 0110-giac-2.js |
| announce | 6381 | 7 | — | 0110-giac-2.js |
| formBoxes | 6414 | 1 | — | 0110-giac-2.js |
| cfRow | 6416 | 1 | — | 0110-giac-2.js |
| cfCol | 6417 | 1 | — | 0110-giac-2.js |
| cfOp | 6418 | 1 | — | 0110-giac-2.js |
| cfBig | 6419 | 1 | — | 0110-giac-2.js |
| cfT | 6420 | 1 | — | 0110-giac-2.js |
| cfLbl | 6421 | 1 | — | 0110-giac-2.js |
| textWidth | 6521 | 1 | — | 0110-giac-2.js |
| cfTeX | 6523 | 1 | — | 0110-giac-2.js |
| renderTeX | 6524 | 4 | — | 0110-giac-2.js |
| scanBox | 6532 | 11 | — | 0110-giac-2.js |
| boxText | 6544 | 5 | — | 0110-giac-2.js |
| asUnknown | 6552 | 5 | — | 0110-giac-2.js |
| formUnknown | 6560 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6562 | 9 | — | 0110-giac-2.js |
| formVar | 6572 | 5 | — | 0110-giac-2.js |
| formValue | 6577 | 10 | — | 0110-giac-2.js |
| eqNames | 6588 | 4 | — | 0110-giac-2.js |
| countEq | 6592 | 1 | — | 0110-giac-2.js |
| formProblems | 6594 | 36 | — | 0110-giac-2.js |
| formMissing | 6631 | 9 | — | 0110-giac-2.js |
| openForm | 6641 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6764 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6826 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6850 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6900 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6904 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6939 | 7 | — | 0110-giac-2.js |
| showCellPos | 6946 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6951 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6980 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6990 | 1 | — | 0110-giac-2.js |
| buildEquations | 6991 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7025 | 2 | — | 0110-giac-2.js |
| removeEquation | 7027 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7038 | 6 | — | 0110-giac-2.js |
| eqSide | 7045 | 5 | — | 0110-giac-2.js |
| solveExpr | 7050 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7064 | 4 | — | 0110-giac-2.js |
| closeForm | 7068 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7080 | 4 | — | 0110-giac-2.js |
| focusBox | 7087 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7096 | 11 | — | 0110-giac-2.js |
| formEnter | 7110 | 17 | — | 0110-giac-2.js |
| formChanged | 7127 | 68 | — | 0110-giac-2.js |
| revealResult | 7199 | 14 | — | 0110-giac-2.js |
| formInsert | 7214 | 17 | — | 0110-giac-2.js |
| formCalculate | 7231 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7264 | 8 | — | 0110-giac-2.js |
| formRestore | 7272 | 8 | — | 0110-giac-2.js |
| formRemember | 7281 | 19 | — | 0110-giac-2.js |
| keepDraft | 7303 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7308 | 5 | — | 0110-giac-2.js |
| formStep | 7314 | 14 | — | 0110-giac-2.js |
| formClear | 7328 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7339 | 23 | — | 0110-giac-2.js |
| matrixCells | 7363 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7373 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7386 | 8 | — | 0110-giac-2.js |
| tableIn | 7403 | 18 | — | 0110-giac-2.js |
| splitRow | 7421 | 1 | — | 0110-giac-2.js |
| pasteValue | 7437 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7445 | 10 | — | 0110-giac-2.js |
| pastedValues | 7456 | 7 | — | 0110-giac-2.js |
| pastedCells | 7464 | 8 | — | 0110-giac-2.js |
| pasteText | 7474 | 6 | — | 0110-giac-2.js |
| clipApi | 7483 | 1 | — | 0110-giac-2.js |
| clipShow | 7486 | 4 | — | 0110-giac-2.js |
| clipLook | 7490 | 8 | — | 0110-giac-2.js |
| clipPaste | 7498 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7511 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7580 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7589 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7618 | 27 | — | 0110-giac-2.js |
| parseBlock | 7646 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7660 | 21 | — | 0110-giac-2.js |
| formPaste | 7681 | 28 | — | 0110-giac-2.js |
| splitTop | 7711 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7722 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7765 | 9 | — | 0110-giac-2.js |
| hasX | 7780 | 1 | — | 0110-giac-2.js |
| r6 | 7781 | 1 | — | 0110-giac-2.js |
| eqVars | 7782 | 4 | — | 0110-giac-2.js |
| formGraphable | 7786 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7806 | 12 | — | 0110-giac-2.js |
| around | 7818 | 1 | — | 0110-giac-2.js |
| pairText | 7819 | 1 | — | 0110-giac-2.js |
| formGraph | 7820 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7904 | 11 | — | 0120-giac-3.js |
| plotSystem | 7916 | 15 | — | 0120-giac-3.js |
| matrixRows | 7942 | 15 | — | 0120-giac-3.js |
| graphRoute | 7957 | 39 | — | 0120-giac-3.js |
| graphOf | 7996 | 23 | — | 0120-giac-3.js |
| graphLabel | 8020 | 2 | — | 0120-giac-3.js |
| plottable | 8027 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8036 | 1 | — | 0120-giac-3.js |
| beforeClose | 8038 | 4 | — | 0120-giac-3.js |
| selectBox | 8044 | 17 | — | 0120-giac-3.js |
| firstPart | 8063 | 1 | — | 0120-giac-3.js |
| referenceParts | 8077 | 1 | — | 0120-giac-3.js |
| referenceText | 8078 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8079 | 1 | — | 0120-giac-3.js |
| lineRefs | 8081 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8082 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8109 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8131 | 1 | — | 0120-giac-3.js |
| asValue | 8134 | 1 | — | 0120-giac-3.js |
| refsPut | 8136 | 23 | — | 0120-giac-3.js |
| putAns | 8165 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8176 | 1 | — | 0120-giac-3.js |
| isOwnName | 8187 | 1 | — | 0120-giac-3.js |
| ansApart | 8188 | 1 | — | 0120-giac-3.js |
| ansFixed | 8189 | 12 | — | 0120-giac-3.js |
| ansNot | 8201 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8215 | 1 | — | 0120-giac-3.js |
| hasConstant | 8248 | 4 | — | 0120-giac-3.js |
| rowValue | 8253 | 9 | — | 0120-giac-3.js |
| insertText | 8266 | 1 | — | 0120-giac-3.js |
| wrapValue | 8267 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8270 | 7 | — | 0120-giac-3.js |
| roundHowText | 8278 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8284 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8290 | 1 | — | 0120-giac-3.js |
| sureZeros | 8295 | 5 | — | 0120-giac-3.js |
| farFrom | 8301 | 8 | — | 0120-giac-3.js |
| halfUlp | 8310 | 1 | — | 0120-giac-3.js |
| keptValue | 8318 | 10 | — | 0120-giac-3.js |
| applyUnc | 8330 | 1 | — | 0120-giac-3.js |
| settlePM | 8335 | 1 | — | 0120-giac-3.js |
| settleUnc | 8340 | 23 | — | 0120-giac-3.js |
| pmRight | 8380 | 1 | — | 0120-giac-3.js |
| lossKind | 8381 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8396 | 1 | — | 0120-giac-3.js |
| lossFound | 8400 | 18 | — | 0120-giac-3.js |
| settleLoss | 8420 | 35 | — | 0120-giac-3.js |
| lossPreview | 8457 | 6 | — | 0120-giac-3.js |
| decParts | 8465 | 1 | — | 0120-giac-3.js |
| sigDigits | 8467 | 1 | — | 0120-giac-3.js |
| roundSig | 8469 | 1 | — | 0120-giac-3.js |
| decAgree | 8471 | 1 | — | 0120-giac-3.js |
| curPrecision | 8473 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8477 | 1 | — | 0120-giac-3.js |
| ansBack | 8493 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8511 | 1 | — | 0120-giac-3.js |
| bigGet | 8517 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8520 | 1 | — | 0120-giac-3.js |
| bigTried | 8521 | 1 | — | 0120-giac-3.js |
| hpGet | 8522 | 1 | — | 0120-giac-3.js |
| selUnc | 8526 | 5 | — | 0120-giac-3.js |
| lineUsable | 8532 | 1 | — | 0120-giac-3.js |
| refApprox | 8534 | 7 | — | 0120-giac-3.js |
| refineRefs | 8545 | 36 | — | 0120-giac-3.js |
| askExact | 8591 | 8 | — | 0120-giac-3.js |
| askValue | 8599 | 12 | — | 0120-giac-3.js |
| sameAsShown | 8613 | 23 | — | 0120-giac-3.js |
| knowSure | 8638 | 26 | — | 0120-giac-3.js |
| sureRefs | 8665 | 6 | — | 0120-giac-3.js |
| lineAgain | 8676 | 1 | — | 0120-giac-3.js |
| ungrouped | 8677 | 1 | — | 0120-giac-3.js |
| bigExact | 8678 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8719 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8731 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8737 | 4 | — | 0120-giac-3.js |
| insertResult | 8742 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8781 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8790 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8792 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8798 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8799 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8807 | 1 | — | 0120-giac-3.js |
| renderHistory | 8815 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8854 | 4 | — | 0120-giac-3.js |
| drawOlder | 8858 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8873 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8877 | 12 | — | 0120-giac-3.js |
| historyItem | 8890 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8953 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8979 | 16 | — | 0120-giac-3.js |
| oneItems | 9002 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9003 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9004 | 11 | — | 0120-giac-3.js |
| oneLines | 9015 | 14 | — | 0120-giac-3.js |
| edgeFade | 9031 | 6 | — | 0120-giac-3.js |
| fadeSel | 9041 | 1 | — | 0120-giac-3.js |
| fadesIn | 9042 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9055 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9067 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9098 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9150 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9151 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9159 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9194 | 1 | — | 0120-giac-3.js |
| historyMenu | 9195 | 93 | — | 0120-giac-3.js |
| functionOfX | 9291 | 8 | — | 0120-giac-3.js |
| outerParens | 9300 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9319 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9378 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9388 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9398 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9411 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9416 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9428 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9430 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9443 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9446 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9466 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9472 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9473 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9480 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9510 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9511 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9515 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9533 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9651 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9699 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9890 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9952 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9987 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10008 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11122 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11136 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11139 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11145 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11146 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11163 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11167 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11168 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11180 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11190 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11252 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11292 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11425 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11467 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11474 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11475 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11487 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11488 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11489 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11490 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11496 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11522 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11536 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11543 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11559 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11628 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11670 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11679 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11688 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11697 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11707 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11723 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11731 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11737 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11753 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11758 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11770 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11771 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11773 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11776 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11782 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11795 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11796 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11798 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11805 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11823 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11834 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11839 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11860 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11870 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11880 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11887 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11895 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11896 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11945 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11949 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11959 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12008 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12026 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12027 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12028 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12029 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12032 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12037 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12044 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12047 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12060 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12062 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12073 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12081 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12109 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12111 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12125 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12141 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12175 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12189 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12196 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12197 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12209 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12214 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12376 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12386 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12404 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12413 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12434 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12440 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12461 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12467 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12477 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12492 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12524 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12529 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12568 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12598 | 4 | — | 0150-a-line-of-the.js |
| layers | 12602 | 17 | — | 0150-a-line-of-the.js |
| panel | 12621 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12666 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12741 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12749 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12766 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12817 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12847 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12874 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12879 | 14 | — | 0160-examples.js |
| runStarter | 12893 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12903 | 1 | — | 0160-examples.js |
| useExample | 13045 | 4 | — | 0160-examples.js |
| openExamples | 13049 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13085 | 8 | — | 0170-catalogs.js |
| readCatalog | 13093 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13147 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13155 | 7 | — | 0170-catalogs.js |
| catName | 13203 | 1 | — | 0170-catalogs.js |
| openCatalog | 13365 | 68 | — | 0170-catalogs.js |
| localName | 13438 | 8 | — | 0170-catalogs.js |
| catalogRow | 13446 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13486 | 6 | — | 0170-catalogs.js |
| argSep | 13494 | 1 | — | 0170-catalogs.js |
| syntaxText | 13495 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13506 | 4 | — | 0170-catalogs.js |
| useItem | 13510 | 5 | — | 0170-catalogs.js |
| unitText | 13553 | 5 | — | 0170-catalogs.js |
| loadSugData | 13558 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13565 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13593 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13609 | 15 | — | 0170-catalogs.js |
| unitsIn | 13626 | 14 | — | 0170-catalogs.js |
| unitNote | 13640 | 1 | — | 0170-catalogs.js |
| conversionChips | 13670 | 13 | — | 0170-catalogs.js |
| nameChips | 13685 | 40 | — | 0170-catalogs.js |
| unitCategory | 13726 | 4 | — | 0170-catalogs.js |
| showSuggest | 13730 | 11 | — | 0170-catalogs.js |
| applySuggest | 13742 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13769 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13811 | 62 | — | 0170-catalogs.js |
| argContext | 13879 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13897 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13934 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13966 | 1 | — | 0180-plot.js |
| topParts | 13968 | 12 | — | 0180-plot.js |
| topEquals | 13981 | 9 | — | 0180-plot.js |
| polarText | 13991 | 1 | — | 0180-plot.js |
| lineItems | 13993 | 28 | — | 0180-plot.js |
| equal2dKey | 14025 | 1 | — | 0180-plot.js |
| equal2dFor | 14026 | 9 | — | 0180-plot.js |
| plotItems | 14035 | 7 | — | 0180-plot.js |
| itemDefines | 14045 | 1 | — | 0180-plot.js |
| boxKind | 14060 | 1 | — | 0180-plot.js |
| tRange | 14062 | 1 | — | 0180-plot.js |
| sampleCurve | 14064 | 28 | — | 0180-plot.js |
| marchCells | 14094 | 48 | — | 0180-plot.js |
| gridAxis | 14142 | 1 | — | 0180-plot.js |
| computeImplicit | 14144 | 50 | — | 0180-plot.js |
| implicitWindow | 14195 | 8 | — | 0180-plot.js |
| shownExpr | 14206 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14218 | 1 | — | 0190-sliders.js |
| fkLetters | 14221 | 4 | — | 0190-sliders.js |
| sliderLetters | 14225 | 10 | — | 0190-sliders.js |
| withSliders | 14236 | 4 | — | 0190-sliders.js |
| sliderOf | 14243 | 9 | — | 0190-sliders.js |
| sliderSet | 14252 | 5 | — | 0190-sliders.js |
| sliderValues | 14257 | 5 | — | 0190-sliders.js |
| sliderShown | 14262 | 1 | — | 0190-sliders.js |
| sliderBox | 14265 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14393 | 22 | — | 0190-sliders.js |
| sliderGif | 14417 | 39 | — | 0190-sliders.js |
| frameWithBand | 14457 | 12 | — | 0190-sliders.js |
| closedCurve | 14471 | 6 | — | 0190-sliders.js |
| selfCrossings | 14483 | 35 | — | 0190-sliders.js |
| crossesItself | 14518 | 40 | — | 0190-sliders.js |
| polarCover | 14567 | 42 | — | 0190-sliders.js |
| overlapShare | 14609 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14649 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14680 | 1 | — | 0190-sliders.js |
| curveValue | 14681 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14702 | 23 | — | 0190-sliders.js |
| computeCurves | 14725 | 12 | — | 0190-sliders.js |
| curvesBox | 14738 | 8 | — | 0190-sliders.js |
| drawCurves | 14746 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14766 | 10 | — | 0190-sliders.js |
| openPlot | 14776 | 213 | — | 0190-sliders.js |
| openPlotWith | 14997 | 30 | — | 0190-sliders.js |
| askEngine | 15032 | 4 | — | 0190-sliders.js |
| askNumber | 15041 | 4 | — | 0190-sliders.js |
| askText | 15047 | 1 | — | 0190-sliders.js |
| withoutC | 15051 | 8 | — | 0190-sliders.js |
| applyPending | 15060 | 45 | — | 0190-sliders.js |
| compute | 15105 | 98 | — | 0190-sliders.js |
| autoView | 15203 | 50 | — | 0190-sliders.js |
| ctlRoom | 15254 | 4 | — | 0190-sliders.js |
| withoutRoom | 15259 | 5 | — | 0190-sliders.js |
| gifRoom | 15265 | 5 | — | 0190-sliders.js |
| niceStep | 15270 | 6 | — | 0190-sliders.js |
| fmt | 15277 | 7 | — | 0190-sliders.js |
| gridValues | 15286 | 8 | — | 0190-sliders.js |
| viewOk | 15295 | 4 | — | 0190-sliders.js |
| draw | 15299 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15410 | 27 | — | 0190-sliders.js |
| shortValue | 15439 | 10 | — | 0190-sliders.js |
| zoom | 15449 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15480 | 134 | — | 0190-sliders.js |
| showPoint | 15614 | 22 | — | 0190-sliders.js |
| setItems | 15637 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15669 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15717 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15718 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15723 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15739 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15743 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15744 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15759 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15788 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15802 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15827 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15889 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15894 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15895 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15897 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15901 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 15913 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15927 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 15933 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15942 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15968 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15986 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16010 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16022 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16031 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16034 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16036 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16044 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16064 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16087 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16095 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16097 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16111 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16137 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16139 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16145 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16160 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16168 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16170 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16190 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16213 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16219 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16226 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16248 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16279 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16285 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16295 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16327 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16347 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16349 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16359 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16377 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16385 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16392 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16409 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16421 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16434 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16436 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16441 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16447 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16448 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16450 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16451 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16458 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16468 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16476 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16528 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16533 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16541 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16556 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16588 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16657 | 65 | — | 0230-area.js |
| syncAreaBox | 16723 | 8 | — | 0230-area.js |
| setAreaOpen | 16733 | 11 | — | 0230-area.js |
| revToggled | 16746 | 11 | — | 0230-area.js |
| revFailed | 16765 | 6 | — | 0230-area.js |
| revLit | 16771 | 1 | — | 0230-area.js |
| revTo3d | 16772 | 25 | — | 0230-area.js |
| revHint | 16799 | 13 | — | 0230-area.js |
| revReady | 16814 | 7 | — | 0230-area.js |
| buildShapes | 16825 | 27 | — | 0230-area.js |
| buildShapes2d | 16852 | 1 | — | 0230-area.js |
| drawShape2d | 16855 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16867 | 23 | — | 0230-area.js |
| areaG | 16890 | 1 | — | 0230-area.js |
| areaTyped | 16894 | 1 | — | 0230-area.js |
| areaPairChanged | 16895 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16967 | 16 | — | 0230-area.js |
| findCrossings | 16987 | 44 | — | 0230-area.js |
| crossingsOver | 17034 | 12 | — | 0230-area.js |
| niceNumber | 17048 | 14 | — | 0230-area.js |
| short | 17062 | 1 | — | 0230-area.js |
| splitRoots | 17064 | 8 | — | 0230-area.js |
| computeArea | 17075 | 12 | — | 0230-area.js |
| areaNotDrawn | 17088 | 10 | — | 0230-area.js |
| areaKey | 17099 | 4 | — | 0230-area.js |
| showAreaMode | 17103 | 7 | — | 0230-area.js |
| setAreaMode | 17110 | 11 | — | 0230-area.js |
| revealArea | 17122 | 9 | — | 0230-area.js |
| computeAreaOnly | 17132 | 95 | — | 0230-area.js |
| seriesY | 17229 | 11 | — | 0230-area.js |
| drawArea | 17240 | 88 | — | 0230-area.js |
| fmtK | 17329 | 5 | — | 0230-area.js |
| revState | 17335 | 4 | — | 0230-area.js |
| revUndoable | 17339 | 12 | — | 0230-area.js |
| revRestore | 17351 | 7 | — | 0230-area.js |
| revOpen | 17359 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17378 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17379 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17381 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17386 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17398 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17401 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17414 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17429 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17478 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17485 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17492 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17503 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17526 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17547 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17561 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17571 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17575 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17630 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17632 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17778 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17805 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17896 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18042 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18074 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18087 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18103 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18104 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18106 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18118 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18131 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18138 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18142 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18153 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18359 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18376 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18542 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18560 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18563 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18587 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18607 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18614 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18639 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18652 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18718 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18831 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18866 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18879 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18909 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18931 | 1 | — | 0260-volume.js |
| shapeTo3d | 18933 | 7 | — | 0260-volume.js |
| buildVolume3d | 18940 | 146 | — | 0260-volume.js |
| volumeAuto | 19088 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19100 | 7 | — | 0260-volume.js |
| drawSphere | 19109 | 26 | — | 0260-volume.js |
| clearVolume | 19136 | 8 | — | 0260-volume.js |
| setVolumeShade | 19146 | 15 | — | 0260-volume.js |
| solidNow | 19169 | 7 | — | 0260-volume.js |
| showSolidValues | 19176 | 17 | — | 0260-volume.js |
| solidRefresh | 19194 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19199 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19206 | 30 | — | 0260-volume.js |
| volumeSetup | 19237 | 10 | — | 0260-volume.js |
| realRegion | 19257 | 10 | — | 0260-volume.js |
| findRealRegion | 19267 | 58 | — | 0260-volume.js |
| signChanges | 19326 | 9 | — | 0260-volume.js |
| polar | 19335 | 1 | — | 0260-volume.js |
| regionExpr | 19338 | 6 | — | 0260-volume.js |
| regionNumeric | 19346 | 10 | — | 0260-volume.js |
| regionDigits | 19357 | 1 | — | 0260-volume.js |
| regionExact | 19363 | 1 | — | 0260-volume.js |
| regionIntegral | 19366 | 8 | — | 0260-volume.js |
| aboutValue | 19375 | 1 | — | 0260-volume.js |
| computeVolume | 19378 | 32 | — | 0260-volume.js |
| encOffer | 19413 | 9 | — | 0260-volume.js |
| computeSurface | 19424 | 71 | — | 0260-volume.js |
| encD | 19518 | 1 | — | 0260-volume.js |
| encGrid | 19520 | 5 | — | 0260-volume.js |
| encParts | 19526 | 22 | — | 0260-volume.js |
| encEdge | 19550 | 14 | — | 0260-volume.js |
| nearSimples | 19565 | 12 | — | 0260-volume.js |
| nearSimple | 19577 | 1 | — | 0260-volume.js |
| shiftSq | 19579 | 1 | — | 0260-volume.js |
| encValues | 19581 | 1 | — | 0260-volume.js |
| encRound | 19583 | 39 | — | 0260-volume.js |
| encRect | 19624 | 33 | — | 0260-volume.js |
| encSum | 19659 | 28 | — | 0260-volume.js |
| encNumeric | 19689 | 6 | — | 0260-volume.js |
| encText | 19696 | 12 | — | 0260-volume.js |
| encExpr | 19710 | 13 | — | 0260-volume.js |
| encIntegral | 19725 | 20 | — | 0260-volume.js |
| encRegion | 19748 | 34 | — | 0260-volume.js |
| computeEnclosed | 19783 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19873 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19874 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19887 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19899 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19920 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19922 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20022 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20095 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20112 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20112 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20114 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20122 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20137 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20145 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20151 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20186 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20196 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20208 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20292 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20298 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20307 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20386 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20388 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20397 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20422 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20453 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20519 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20539 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20552 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20563 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20564 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20570 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20628 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20629 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20629 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20630 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20631 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20632 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20633 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20670 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20684 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20685 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20691 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20715 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20724 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20759 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20766 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20769 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20776 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20794 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20801 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20829 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20836 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20841 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20842 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21032 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21045 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21095 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21103 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21119 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21153 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21171 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21172 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21179 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21185 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21197 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21202 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21217 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21236 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21257 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21307 | 10 | — | 0290-3d-plot-1.js |
| labText | 21318 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21321 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21322 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21333 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21348 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21353 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21372 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21387 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21416 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21418 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21420 | 1 | — | 0290-3d-plot-1.js |
| digits | 21422 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21432 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21436 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21443 | 29 | — | 0290-3d-plot-1.js |
| digText | 21473 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21482 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21484 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21486 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21490 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21502 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21582 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21591 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21607 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21614 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21787 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21814 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21843 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21864 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21876 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21889 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21902 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21960 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21963 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21992 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22070 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22101 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22142 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22187 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22194 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22200 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22209 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22214 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22220 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22221 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22222 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22226 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22227 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22228 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22236 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22288 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22312 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22369 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22399 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22432 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22456 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22463 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22522 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22529 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22740 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22759 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22802 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22805 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22806 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22808 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22812 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22818 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22933 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22982 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23002 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23137 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23150 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23207 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23328 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23493 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23536 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23737 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23758 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23760 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23771 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23790 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23821 | 1 | — | 0310-3d-plot-3.js |
| pp | 23823 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23826 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23833 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23843 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23850 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23888 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23928 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23936 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23943 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23973 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23975 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23982 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23999 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24013 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24088 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24203 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24273 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24302 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24355 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24380 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24439 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24451 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24703 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24707 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25494 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25507 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25528 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25559 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25779 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25780 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25782 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25791 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25792 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25794 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25797 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25798 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25804 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25815 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25816 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25829 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25862 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25876 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25896 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25919 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25943 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25963 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25980 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25985 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25991 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26005 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26006 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26023 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26049 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26063 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26087 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26100 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26127 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26670 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26676 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26680 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26681 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26682 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26688 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26707 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26765 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26769 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26775 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26783 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26796 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27001 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27058 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27061 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27064 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27065 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27066 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27092 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27099 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27111 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27120 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27140 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27163 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27169 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27173 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27192 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27230 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27274 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27308 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27310 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27311 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27317 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27319 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27331 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27344 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27356 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27367 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27386 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27399 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27421 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27428 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27440 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27445 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27490 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27518 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27533 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27581 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27829 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27854 | 14 | — | 0380-user-definitions.js |
| noteNames | 27869 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27888 | 8 | — | 0380-user-definitions.js |
| noArgument | 27897 | 1 | — | 0380-user-definitions.js |
| savedForm | 27899 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27904 | 30 | — | 0380-user-definitions.js |
| renameDef | 27938 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27949 | 5 | — | 0380-user-definitions.js |
| defsNow | 27987 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27993 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28009 | 1 | — | 0380-user-definitions.js |
| openDefs | 28010 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28165 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28173 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28192 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28220 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28230 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28231 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28240 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28251 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28261 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28305 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28326 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28338 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28351 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28364 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28365 | 28 | — | 0400-history-search-selection.js |
| selKey | 28398 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28399 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28423 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28448 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28456 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28485 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28493 | 12 | — | 0400-history-search-selection.js |
| selMore | 28505 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28578 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28583 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28595 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28596 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28612 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28621 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28651 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28665 | 7 | — | 0410-memory-keys.js |
| showMemory | 28672 | 10 | — | 0410-memory-keys.js |
| memOp | 28688 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28707 | 1 | — | 0410-memory-keys.js |
| memRecall | 28716 | 3 | — | 0410-memory-keys.js |
| memAdd | 28721 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28791 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28805 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28822 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28827 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28844 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28854 | 5 | — | 0420-what-is-new.js |
| CARDS | 28861 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28869 | 5 | — | 0420-what-is-new.js |
| closeNews | 28876 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28877 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28921 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28944 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28945 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28948 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28959 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28961 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28990 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29000 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29005 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29014 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29064 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29066 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29082 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29092 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29102 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29110 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29112 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29133 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29155 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29173 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29182 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29199 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29202 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29208 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29217 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29227 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29238 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29263 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29267 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29274 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29295 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29296 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29310 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29316 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29322 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29337 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29441 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29448 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29476 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29482 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29491 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29498 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29505 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29507 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29513 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29518 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29523 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29524 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29525 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29534 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29539 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29550 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29557 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29581 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29584 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29601 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29632 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29639 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29642 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29645 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29649 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29660 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29679 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29901 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29918 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29920 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29928 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29932 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29939 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29948 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29955 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29962 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 29985 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29986 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29990 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30002 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30016 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30078 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30111 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30198 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30211 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30248 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30250 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30252 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30255 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30262 | 1 | — | 0440-everyday-calculations.js |
| grown | 30265 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30267 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30346 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30348 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30387 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30394 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30396 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30397 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30399 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30399 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30401 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30403 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30406 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30410 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30410 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30412 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30413 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30414 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30416 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30418 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30431 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30435 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30436 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30440 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30499 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30509 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30519 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30617 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30691 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30740 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30817 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30861 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30871 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30931 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30938 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30940 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30960 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30961 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30962 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30964 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30967 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30968 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31014 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31029 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31033 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31039 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31045 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31092 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31108 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31110 | 5 | — | 0460-statistics-1.js |
| statNum | 31116 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31131 | 5 | — | 0460-statistics-1.js |
| statVal | 31140 | 4 | — | 0460-statistics-1.js |
| statPlain | 31152 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31163 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31175 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31187 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31200 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31207 | 4 | — | 0460-statistics-1.js |
| statMedian | 31217 | 1 | — | 0460-statistics-1.js |
| statSum | 31221 | 5 | — | 0460-statistics-1.js |
| statOne | 31227 | 17 | — | 0460-statistics-1.js |
| allSame | 31247 | 1 | — | 0460-statistics-1.js |
| statLine | 31250 | 17 | — | 0460-statistics-1.js |
| statR2 | 31269 | 10 | — | 0460-statistics-1.js |
| statModels | 31280 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31397 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31411 | 1 | — | 0460-statistics-1.js |
| notePut | 31412 | 1 | — | 0460-statistics-1.js |
| noteSum | 31413 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31414 | 21 | — | 0460-statistics-1.js |
| slipKey | 31463 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31465 | 155 | — | 0460-statistics-1.js |
| importDecode | 31635 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31653 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31674 | 7 | — | 0460-statistics-1.js |
| importParse | 31682 | 33 | — | 0460-statistics-1.js |
| importFailText | 31715 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31728 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31743 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31819 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31843 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31849 | 2 | — | 0460-statistics-1.js |
| noteWord | 31853 | 1 | — | 0460-statistics-1.js |
| noteUses | 31855 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31869 | 684 | statImport | 0460-statistics-1.js |
| statLgamma | 32558 | 9 | — | 0470-statistics-2.js |
| DISTS | 32568 | 7 | — | 0470-statistics-2.js |
| distCheck | 32577 | 7 | — | 0470-statistics-2.js |
| distPdf | 32585 | 14 | — | 0470-statistics-2.js |
| distMoments | 32620 | 7 | — | 0470-statistics-2.js |
| distRange | 32627 | 8 | — | 0470-statistics-2.js |
| distExpr | 32641 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32658 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32701 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32729 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32745 | 8 | — | 0470-statistics-2.js |
| tickNum | 32753 | 1 | — | 0470-statistics-2.js |
| binStep | 32757 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32768 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32770 | 1 | — | 0470-statistics-2.js |
| statsNow | 32776 | 1 | — | 0470-statistics-2.js |
| statsWith | 32783 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32795 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32818 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32832 | 747 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33583 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33589 | 5 | — | 0470-statistics-2.js |
| unitKind | 33604 | 1 | — | 0470-statistics-2.js |
| convUnits | 33607 | 1 | — | 0470-statistics-2.js |
| unitShort | 33609 | 1 | — | 0470-statistics-2.js |
| unitName | 33611 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33613 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33614 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33616 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33618 | 4 | — | 0470-statistics-2.js |
| plainText | 33628 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33630 | 6 | — | 0470-statistics-2.js |
| currencySign | 33637 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33644 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33646 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33649 | 1 | — | 0470-statistics-2.js |
| unitParts | 33651 | 12 | — | 0470-statistics-2.js |
| unitWords | 33664 | 1 | — | 0470-statistics-2.js |
| unitFind | 33666 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33688 | 33 | — | 0470-statistics-2.js |
| openConverter | 33723 | 5 | — | 0470-statistics-2.js |
| convertPane | 33735 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33742 | 255 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34203 | 1 | — | 0480-tools-1.js |
| toolMatches | 34204 | 6 | — | 0480-tools-1.js |
| toolTexts | 34215 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34228 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34237 | 4 | — | 0480-tools-1.js |
| toolMoment | 34246 | 1 | — | 0480-tools-1.js |
| toolCopy | 34247 | 1 | — | 0480-tools-1.js |
| toolKeep | 34248 | 1 | — | 0480-tools-1.js |
| toolMemo | 34250 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34251 | 1 | — | 0480-tools-1.js |
| itApi | 34252 | 8 | — | 0480-tools-1.js |
| loadCAD | 34261 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34267 | 4 | — | 0480-tools-1.js |
| cadApi | 34271 | 12 | — | 0480-tools-1.js |
| openCAD | 34283 | 4 | — | 0480-tools-1.js |
| pickCad | 34289 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34314 | 8 | — | 0480-tools-1.js |
| cadArrived | 34322 | 26 | — | 0480-tools-1.js |
| loadAR | 34349 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34352 | 4 | — | 0480-tools-1.js |
| arApi | 34358 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34365 | 3 | — | 0480-tools-1.js |
| loadTech | 34371 | 4 | — | 0480-tools-1.js |
| jsonOf | 34375 | 1 | — | 0480-tools-1.js |
| techApi | 34376 | 23 | — | 0480-tools-1.js |
| openTech | 34399 | 3 | — | 0480-tools-1.js |
| openToolLine | 34403 | 1 | — | 0480-tools-1.js |
| itKindOf | 34408 | 17 | — | 0480-tools-1.js |
| itWork | 34425 | 4 | — | 0480-tools-1.js |
| itPreview | 34430 | 8 | — | 0480-tools-1.js |
| itCommit | 34439 | 13 | — | 0480-tools-1.js |
| updateItBand | 34455 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34471 | 3 | — | 0480-tools-1.js |
| useTool | 34474 | 11 | — | 0480-tools-1.js |
| toolRow | 34485 | 5 | — | 0480-tools-1.js |
| openTools | 34490 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34556 | 2 | — | 0480-tools-1.js |
| PV | 34559 | 23 | — | 0480-tools-1.js |
| PHYS | 34584 | 146 | — | 0480-tools-1.js |
| sigDigits | 34731 | 8 | — | 0480-tools-1.js |
| sigRound | 34743 | 17 | — | 0480-tools-1.js |
| unitShow | 34761 | 1 | — | 0480-tools-1.js |
| supNum | 34762 | 1 | — | 0480-tools-1.js |
| unitDim | 34765 | 8 | — | 0480-tools-1.js |
| closedExpr | 34776 | 1 | — | 0480-tools-1.js |
| physValue | 34777 | 16 | — | 0480-tools-1.js |
| physParse | 34794 | 6 | — | 0480-tools-1.js |
| physAsk | 34813 | 1 | — | 0480-tools-1.js |
| physGate | 34815 | 21 | — | 0480-tools-1.js |
| physSolve | 34836 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34888 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35085 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35086 | 1 | — | 0480-tools-1.js |
| prRng | 35089 | 5 | — | 0480-tools-1.js |
| prGcd | 35094 | 1 | — | 0480-tools-1.js |
| prQ | 35095 | 1 | — | 0480-tools-1.js |
| prQtext | 35096 | 1 | — | 0480-tools-1.js |
| prPoly | 35099 | 9 | — | 0480-tools-1.js |
| prMake | 35109 | 75 | — | 0480-tools-1.js |
| prSteps | 35185 | 1 | — | 0480-tools-1.js |
| prAsk | 35186 | 6 | — | 0480-tools-1.js |
| prAnswer | 35193 | 8 | — | 0480-tools-1.js |
| prParts | 35202 | 7 | — | 0480-tools-1.js |
| prJudge | 35210 | 23 | — | 0480-tools-1.js |
| prHint | 35234 | 11 | — | 0480-tools-1.js |
| prRedo | 35245 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35246 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35247 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35251 | 2 | — | 0480-tools-1.js |
| prIsIT | 35253 | 1 | — | 0480-tools-1.js |
| prSub | 35254 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35255 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35256 | 76 | — | 0480-tools-1.js |
| prAskIT | 35332 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35358 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35370 | 18 | — | 0480-tools-1.js |
| prHintIT | 35389 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35417 | 32 | — | 0480-tools-1.js |
| itGoName | 35565 | 6 | — | 0490-tools-2.js |
| itGo | 35571 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35576 | 23 | — | 0490-tools-2.js |
| openITIndex | 35599 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35613 | 13 | — | 0490-tools-2.js |
| prPrint | 35626 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35636 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35746 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35830 | 1 | — | 0490-tools-2.js |
| cardOf | 35839 | 1 | — | 0490-tools-2.js |
| levelName | 35840 | 1 | — | 0490-tools-2.js |
| openLearn | 35841 | 30 | — | 0490-tools-2.js |
| cardGraph | 35872 | 37 | — | 0490-tools-2.js |
| cardExample | 35913 | 18 | — | 0490-tools-2.js |
| cardSection | 35931 | 1 | — | 0490-tools-2.js |
| symLearned | 35948 | 1 | — | 0490-tools-2.js |
| symDictInto | 35949 | 25 | — | 0490-tools-2.js |
| symExample | 35978 | 7 | — | 0490-tools-2.js |
| symSlider | 35986 | 28 | — | 0490-tools-2.js |
| openSymCard | 36015 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36042 | 33 | — | 0490-tools-2.js |
| openCard | 36076 | 34 | — | 0490-tools-2.js |
| autoArgs | 36111 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36112 | 27 | — | 0490-tools-2.js |
| keyWhere | 36143 | 8 | — | 0490-tools-2.js |
| howShown | 36151 | 1 | — | 0490-tools-2.js |
| howGo | 36152 | 1 | — | 0490-tools-2.js |
| howRow | 36153 | 9 | — | 0490-tools-2.js |
| cardForLine | 36163 | 24 | — | 0490-tools-2.js |
| cardKeys | 36188 | 1 | — | 0490-tools-2.js |
| cardHow | 36193 | 7 | — | 0490-tools-2.js |
| lsE | 36201 | 1 | — | 0490-tools-2.js |
| lsS | 36202 | 1 | — | 0490-tools-2.js |
| ownText | 36204 | 1 | — | 0490-tools-2.js |
| lessonFill | 36215 | 10 | — | 0490-tools-2.js |
| prHow | 36227 | 1 | — | 0490-tools-2.js |
| unitSheet | 36230 | 10 | — | 0490-tools-2.js |
| newestLine | 36243 | 1 | — | 0490-tools-2.js |
| openToolId | 36244 | 1 | — | 0490-tools-2.js |
| open3dTry | 36245 | 7 | — | 0490-tools-2.js |
| needLine | 36252 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36253 | 36 | — | 0490-tools-2.js |
| openAppCard | 36289 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36308 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36313 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36321 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36333 | 8 | — | 0500-lists.js |
| openLists | 36341 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36365 | 2 | — | 0510-result-actions.js |
| copyActs | 36367 | 1 | — | 0510-result-actions.js |
| valueSheet | 36368 | 6 | — | 0510-result-actions.js |
| resultSheet | 36382 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36395 | 7 | — | 0510-result-actions.js |
| keepResult | 36410 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36420 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36596 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36804 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36846 | 1 | — | 0520-settings.js |
| updateChips | 36847 | 12 | — | 0520-settings.js |
| fitBar | 36867 | 6 | — | 0520-settings.js |
| fitEntry | 36892 | 27 | — | 0520-settings.js |
| fieldInSight | 36921 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36931 | 10 | — | 0520-settings.js |
| precisionOther | 36942 | 6 | — | 0520-settings.js |
| cycle | 36948 | 7 | — | 0520-settings.js |
| quickNow | 36959 | 1 | — | 0520-settings.js |
| quickSheet | 36960 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36982 | 6 | — | 0520-settings.js |
| saveSettings | 36993 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37011 | 5 | — | 0530-about.js |
| shareApp | 37017 | 6 | — | 0530-about.js |
| sendFeedback | 37025 | 9 | — | 0530-about.js |
| openAbout | 37034 | 51 | — | 0530-about.js |
| loadLicenses | 37086 | 10 | — | 0530-about.js |
| openLicenses | 37096 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37125 | 1 | — | 0540-pro.js |
| proPrompt | 37131 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37168 | 5 | — | 0540-pro.js |
| openTerms | 37176 | 1 | — | 0540-pro.js |
| cautionLine | 37182 | 4 | — | 0540-pro.js |
| joinSentences | 37187 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37192 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37204 | 1 | — | 0540-pro.js |
| PRO_LINE | 37206 | 24 | — | 0540-pro.js |
| PRO_INFO | 37231 | 32 | — | 0540-pro.js |
| proFeatures | 37267 | 7 | — | 0540-pro.js |
| proIco | 37297 | 6 | — | 0540-pro.js |
| freeFeatures | 37304 | 6 | — | 0540-pro.js |
| openPro | 37310 | 7 | — | 0540-pro.js |
| proStrip | 37321 | 18 | — | 0540-pro.js |
| fillPro | 37339 | 78 | — | 0540-pro.js |
| buyPro | 37417 | 4 | — | 0540-pro.js |
| restorePro | 37421 | 5 | — | 0540-pro.js |
| proChanged | 37427 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37443 | 30 | — | 0550-export.js |
| plainNumber | 37478 | 4 | — | 0550-export.js |
| clearHistImport | 37490 | 4 | histImport | 0550-export.js |
| importHistory | 37494 | 6 | histImport | 0550-export.js |
| csvContext | 37515 | 6 | — | 0550-export.js |
| readContext | 37521 | 13 | — | 0550-export.js |
| mapSnapshot | 37534 | 1 | — | 0550-export.js |
| fitFormOk | 37539 | 1 | — | 0550-export.js |
| histArith | 37540 | 1 | — | 0550-export.js |
| histValueOk | 37541 | 1 | — | 0550-export.js |
| saysExact | 37544 | 1 | — | 0550-export.js |
| keptValueOk | 37545 | 1 | — | 0550-export.js |
| histDec | 37553 | 1 | — | 0550-export.js |
| histKindCell | 37561 | 1 | — | 0550-export.js |
| histValueCell | 37569 | 1 | — | 0550-export.js |
| histSolFits | 37572 | 9 | — | 0550-export.js |
| histValueFits | 37584 | 21 | — | 0550-export.js |
| histToolFromFile | 37609 | 15 | — | 0550-export.js |
| exprForm | 37628 | 1 | — | 0550-export.js |
| histKeyExpr | 37629 | 1 | — | 0550-export.js |
| histFromComma | 37631 | 7 | — | 0550-export.js |
| histFromFile | 37642 | 6 | — | 0550-export.js |
| histExprFromFile | 37651 | 4 | — | 0550-export.js |
| histMinute | 37657 | 1 | — | 0550-export.js |
| histFileSame | 37670 | 23 | — | 0550-export.js |
| histAnswerKey | 37696 | 6 | — | 0550-export.js |
| histSameLine | 37705 | 2 | — | 0550-export.js |
| renumberRead | 37711 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37726 | 6 | — | 0550-export.js |
| parseHistoryFile | 37733 | 94 | — | 0550-export.js |
| histCsvKey | 37852 | 1 | — | 0550-export.js |
| readHistoryFile | 37861 | 85 | histPinned | 0550-export.js |
| historyFileText | 37950 | 1 | — | 0550-export.js |
| exportHistory | 37953 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37977 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37982 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37990 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38000 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38006 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38015 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38033 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38063 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38086 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38098 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38109 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38147 | 7 | — | 0570-back-pause.js |
| resetKeys | 38158 | 5 | — | 0570-back-pause.js |
| resetSheet | 38163 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38188 | 12 | — | 0570-back-pause.js |
| undoReady | 38202 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38206 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38208 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38211 | 7 | — | 0570-back-pause.js |
| resetAll | 38218 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38248 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38257 | 23 | — | 0570-back-pause.js |
| defsOf | 38280 | 1 | — | 0570-back-pause.js |
| namesGone | 38282 | 10 | — | 0570-back-pause.js |
| putBackLater | 38295 | 7 | — | 0570-back-pause.js |
| lostSheet | 38304 | 10 | — | 0570-back-pause.js |
| resetUndo | 38314 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38375 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38384 | 4 | — | 0570-back-pause.js |
| plainObj | 38388 | 1 | — | 0570-back-pause.js |
| keptInner | 38390 | 1 | — | 0570-back-pause.js |
| nameOk | 38392 | 1 | — | 0570-back-pause.js |
| textOk | 38393 | 1 | — | 0570-back-pause.js |
| defVarOk | 38394 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38395 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38398 | 2 | — | 0570-back-pause.js |
| backupValue | 38401 | 57 | — | 0570-back-pause.js |
| backupCheck | 38461 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38510 | 4 | — | 0570-back-pause.js |
| utf8Size | 38535 | 10 | — | 0570-back-pause.js |
| megabytes | 38545 | 1 | — | 0570-back-pause.js |
| groupedInt | 38546 | 1 | — | 0570-back-pause.js |
| backupOver | 38548 | 35 | — | 0570-back-pause.js |
| backupData | 38584 | 24 | — | 0570-back-pause.js |
| backupExport | 38608 | 31 | — | 0570-back-pause.js |
| backupSaved | 38640 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38654 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38672 | 13 | — | 0570-back-pause.js |
| backupArrived | 38686 | 7 | — | 0570-back-pause.js |
| backupSheet | 38694 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38724 | 1 | — | 0570-back-pause.js |
| defineEach | 38726 | 13 | — | 0570-back-pause.js |
| backupApply | 38739 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38790 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38791 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38824 | 3 | — | 0580-boot.js |
| activeSkin | 38827 | 1 | — | 0580-boot.js |
| skinFace | 38829 | 6 | — | 0580-boot.js |
| openSettingAt | 38836 | 8 | — | 0580-boot.js |
| openThemes | 38845 | 5 | — | 0580-boot.js |
| closeSkinTip | 38855 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38856 | 21 | skinTip | 0580-boot.js |
| tellBars | 38880 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38890 | 7 | — | 0580-boot.js |
| addKeyHint | 38898 | 4 | — | 0580-boot.js |
| syncKeyHints | 38902 | 6 | — | 0580-boot.js |
| fitKeyHints | 38910 | 13 | — | 0580-boot.js |
| applyTheme | 38924 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38955 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38980 | 19 | — | 0580-boot.js |
| chooseLanguage | 39002 | 5 | — | 0580-boot.js |
| langAutoLabel | 39008 | 5 | — | 0580-boot.js |
| langAutoNote | 39013 | 1 | — | 0580-boot.js |
| setLanguage | 39014 | 25 | — | 0580-boot.js |
| boot | 39063 | 29 | — | 0580-boot.js |
| startupMark | 39097 | 8 | — | 0580-boot.js |
| startEngine | 39105 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
