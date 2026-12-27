# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,168、ページの関数の一番上の関数 1,799、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24706 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32832 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31869 | 684 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26126 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5728 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33742 | 255 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24450 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27580 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29679 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14775 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36596 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18152 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26795 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23535 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9698 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20841 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34888 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22528 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21613 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18375 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12213 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23327 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31465 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28009 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18939 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34584 | 146 | tools | 0480-tools-1.js |
| revShells | 17631 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17895 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5038 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15479 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12383 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1872 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2867 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1694 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11440 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1879 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2372 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28190 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8813 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2834 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28303 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31741 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1876 | 57 | 2 | keepLine, releaseKept |
| histSel | 1854 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1881 | 8 | 2 | liveCell, liveCellOff |
| page | 2163 | 8 | 2 | setPage, settingsChanged |
| sugData | 13525 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1856 | 5 | 2 | memAdd, memOp |
| backupTip | 38789 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1854 | 4 | 2 | closeNews, showNews |
| fromBand | 1882 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5657 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5657 | 3 | 2 | commit, commitWork |
| skinTip | 38854 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1854 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1881 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1952 | 2 | 2 | autoFold, foldKeys |
| refitT | 852 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 936 | 1 | 2 | openSettings, saveSettings |
| livePending | 1880 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3587 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5657 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12872 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13525 | 1 | 2 | invalidateCatalogs, loadSugData |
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
| busyTimer | 5657 | 2 | 1 | commitWork |
| flashTimer | 6021 | 2 | 1 | flashRecorded |
| iRad | 15890 | 2 | 1 | computeCurveSolid |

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
| noEndZeros | 4192 | 7 | — | 0090-elements-2.js |
| numberNodes | 4202 | 41 | — | 0090-elements-2.js |
| plainInto | 4244 | 14 | — | 0090-elements-2.js |
| groupText | 4264 | 14 | — | 0090-elements-2.js |
| mathWords | 4282 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4346 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4377 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4414 | 7 | — | 0090-elements-2.js |
| showResult | 4421 | 20 | — | 0090-elements-2.js |
| showReply | 4441 | 1 | — | 0090-elements-2.js |
| fitLines | 4444 | 34 | — | 0090-elements-2.js |
| isMathWord | 4481 | 1 | — | 0090-elements-2.js |
| mathResult | 4484 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4695 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4696 | 6 | — | 0090-elements-2.js |
| argName | 4782 | 8 | — | 0090-elements-2.js |
| argNames | 4790 | 1 | — | 0090-elements-2.js |
| kindText | 4791 | 7 | — | 0090-elements-2.js |
| localMessage | 4800 | 16 | — | 0090-elements-2.js |
| sayable | 4824 | 1 | — | 0090-elements-2.js |
| POLE | 4825 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4826 | 1 | — | 0090-elements-2.js |
| typedCall | 4828 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4832 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4843 | 1 | — | 0100-giac-1.js |
| casKind | 4847 | 4 | — | 0100-giac-1.js |
| lateReply | 4851 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4853 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4866 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4867 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4877 | 7 | — | 0100-giac-1.js |
| casHint | 4885 | 13 | — | 0100-giac-1.js |
| casLoad | 4901 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4905 | 9 | — | 0100-giac-1.js |
| casFailText | 4916 | 1 | — | 0100-giac-1.js |
| casPlain | 4923 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4924 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4929 | 6 | — | 0100-giac-1.js |
| casChecks | 4938 | 1 | — | 0100-giac-1.js |
| casSame | 4939 | 1 | — | 0100-giac-1.js |
| casClose | 4939 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4940 | 1 | — | 0100-giac-1.js |
| casCheck | 4940 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4947 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4977 | 21 | — | 0100-giac-1.js |
| casAngled | 5003 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5009 | 16 | — | 0100-giac-1.js |
| casSigned | 5028 | 9 | — | 0100-giac-1.js |
| casTry | 5038 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5186 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5209 | 64 | — | 0100-giac-1.js |
| whyNone | 5274 | 6 | — | 0100-giac-1.js |
| topArgs | 5281 | 10 | — | 0100-giac-1.js |
| orderNote | 5293 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5296 | 1 | — | 0100-giac-1.js |
| engineForm | 5297 | 1 | — | 0100-giac-1.js |
| exactAgain | 5308 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5319 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5357 | 15 | — | 0100-giac-1.js |
| quantityName | 5372 | 1 | — | 0100-giac-1.js |
| dimText | 5374 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5386 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5396 | 11 | — | 0100-giac-1.js |
| targetOf | 5408 | 19 | — | 0100-giac-1.js |
| dimSum | 5428 | 1 | — | 0100-giac-1.js |
| powersOf | 5429 | 1 | — | 0100-giac-1.js |
| sourceOf | 5431 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5450 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5451 | 1 | — | 0100-giac-1.js |
| otherKind | 5452 | 1 | — | 0100-giac-1.js |
| nearKind | 5455 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5507 | 25 | — | 0100-giac-1.js |
| showPreview | 5540 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5552 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5553 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5554 | 39 | — | 0100-giac-1.js |
| inchHint | 5596 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5610 | 1 | — | 0100-giac-1.js |
| symbolNote | 5613 | 21 | — | 0100-giac-1.js |
| inNote | 5635 | 4 | — | 0100-giac-1.js |
| inchNote | 5639 | 10 | — | 0100-giac-1.js |
| cutMessage | 5650 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5672 | 1 | — | 0100-giac-1.js |
| fieldStep | 5673 | 1 | — | 0100-giac-1.js |
| later | 5674 | 1 | — | 0100-giac-1.js |
| waits | 5675 | 1 | — | 0100-giac-1.js |
| commit | 5696 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5715 | 7 | — | 0100-giac-1.js |
| exactCame | 5725 | 3 | — | 0100-giac-1.js |
| commitWork | 5728 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6013 | 1 | — | 0100-giac-1.js |
| keptStale | 6014 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6018 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6022 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6032 | 12 | — | 0100-giac-1.js |
| keepLine | 6044 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6085 | 20 | — | 0100-giac-1.js |
| releaseKept | 6107 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6139 | 1 | — | 0100-giac-1.js |
| keptCut | 6146 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6197 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6222 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6255 | 16 | — | 0100-giac-1.js |
| definitionKept | 6273 | 23 | — | 0100-giac-1.js |
| definitionMade | 6296 | 11 | — | 0100-giac-1.js |
| setInput | 6307 | 12 | — | 0100-giac-1.js |
| hasAns | 6325 | 1 | — | 0110-giac-2.js |
| ansResolved | 6326 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6347 | 7 | — | 0110-giac-2.js |
| announce | 6379 | 7 | — | 0110-giac-2.js |
| formBoxes | 6412 | 1 | — | 0110-giac-2.js |
| cfRow | 6414 | 1 | — | 0110-giac-2.js |
| cfCol | 6415 | 1 | — | 0110-giac-2.js |
| cfOp | 6416 | 1 | — | 0110-giac-2.js |
| cfBig | 6417 | 1 | — | 0110-giac-2.js |
| cfT | 6418 | 1 | — | 0110-giac-2.js |
| cfLbl | 6419 | 1 | — | 0110-giac-2.js |
| textWidth | 6519 | 1 | — | 0110-giac-2.js |
| cfTeX | 6521 | 1 | — | 0110-giac-2.js |
| renderTeX | 6522 | 4 | — | 0110-giac-2.js |
| scanBox | 6530 | 11 | — | 0110-giac-2.js |
| boxText | 6542 | 5 | — | 0110-giac-2.js |
| asUnknown | 6550 | 5 | — | 0110-giac-2.js |
| formUnknown | 6558 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6560 | 9 | — | 0110-giac-2.js |
| formVar | 6570 | 5 | — | 0110-giac-2.js |
| formValue | 6575 | 10 | — | 0110-giac-2.js |
| eqNames | 6586 | 4 | — | 0110-giac-2.js |
| countEq | 6590 | 1 | — | 0110-giac-2.js |
| formProblems | 6592 | 36 | — | 0110-giac-2.js |
| formMissing | 6629 | 9 | — | 0110-giac-2.js |
| openForm | 6639 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6762 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6824 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6848 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6898 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6902 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6937 | 7 | — | 0110-giac-2.js |
| showCellPos | 6944 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6949 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6978 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6988 | 1 | — | 0110-giac-2.js |
| buildEquations | 6989 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7023 | 2 | — | 0110-giac-2.js |
| removeEquation | 7025 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7036 | 6 | — | 0110-giac-2.js |
| eqSide | 7043 | 5 | — | 0110-giac-2.js |
| solveExpr | 7048 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7062 | 4 | — | 0110-giac-2.js |
| closeForm | 7066 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7078 | 4 | — | 0110-giac-2.js |
| focusBox | 7085 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7094 | 11 | — | 0110-giac-2.js |
| formEnter | 7108 | 17 | — | 0110-giac-2.js |
| formChanged | 7125 | 68 | — | 0110-giac-2.js |
| revealResult | 7197 | 14 | — | 0110-giac-2.js |
| formInsert | 7212 | 17 | — | 0110-giac-2.js |
| formCalculate | 7229 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7262 | 8 | — | 0110-giac-2.js |
| formRestore | 7270 | 8 | — | 0110-giac-2.js |
| formRemember | 7279 | 19 | — | 0110-giac-2.js |
| keepDraft | 7301 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7306 | 5 | — | 0110-giac-2.js |
| formStep | 7312 | 14 | — | 0110-giac-2.js |
| formClear | 7326 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7337 | 23 | — | 0110-giac-2.js |
| matrixCells | 7361 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7371 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7384 | 8 | — | 0110-giac-2.js |
| tableIn | 7401 | 18 | — | 0110-giac-2.js |
| splitRow | 7419 | 1 | — | 0110-giac-2.js |
| pasteValue | 7435 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7443 | 10 | — | 0110-giac-2.js |
| pastedValues | 7454 | 7 | — | 0110-giac-2.js |
| pastedCells | 7462 | 8 | — | 0110-giac-2.js |
| pasteText | 7472 | 6 | — | 0110-giac-2.js |
| clipApi | 7481 | 1 | — | 0110-giac-2.js |
| clipShow | 7484 | 4 | — | 0110-giac-2.js |
| clipLook | 7488 | 8 | — | 0110-giac-2.js |
| clipPaste | 7496 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7509 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7578 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7587 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7616 | 27 | — | 0110-giac-2.js |
| parseBlock | 7644 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7658 | 21 | — | 0110-giac-2.js |
| formPaste | 7679 | 28 | — | 0110-giac-2.js |
| splitTop | 7709 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7720 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7763 | 9 | — | 0110-giac-2.js |
| hasX | 7778 | 1 | — | 0110-giac-2.js |
| r6 | 7779 | 1 | — | 0110-giac-2.js |
| eqVars | 7780 | 4 | — | 0110-giac-2.js |
| formGraphable | 7784 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7804 | 12 | — | 0110-giac-2.js |
| around | 7816 | 1 | — | 0110-giac-2.js |
| pairText | 7817 | 1 | — | 0110-giac-2.js |
| formGraph | 7818 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7902 | 11 | — | 0120-giac-3.js |
| plotSystem | 7914 | 15 | — | 0120-giac-3.js |
| matrixRows | 7940 | 15 | — | 0120-giac-3.js |
| graphRoute | 7955 | 39 | — | 0120-giac-3.js |
| graphOf | 7994 | 23 | — | 0120-giac-3.js |
| graphLabel | 8018 | 2 | — | 0120-giac-3.js |
| plottable | 8025 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8034 | 1 | — | 0120-giac-3.js |
| beforeClose | 8036 | 4 | — | 0120-giac-3.js |
| selectBox | 8042 | 17 | — | 0120-giac-3.js |
| firstPart | 8061 | 1 | — | 0120-giac-3.js |
| referenceParts | 8075 | 1 | — | 0120-giac-3.js |
| referenceText | 8076 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8077 | 1 | — | 0120-giac-3.js |
| lineRefs | 8079 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8080 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8107 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8129 | 1 | — | 0120-giac-3.js |
| asValue | 8132 | 1 | — | 0120-giac-3.js |
| refsPut | 8134 | 23 | — | 0120-giac-3.js |
| putAns | 8163 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8174 | 1 | — | 0120-giac-3.js |
| isOwnName | 8185 | 1 | — | 0120-giac-3.js |
| ansApart | 8186 | 1 | — | 0120-giac-3.js |
| ansFixed | 8187 | 12 | — | 0120-giac-3.js |
| ansNot | 8199 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8213 | 1 | — | 0120-giac-3.js |
| hasConstant | 8246 | 4 | — | 0120-giac-3.js |
| rowValue | 8251 | 9 | — | 0120-giac-3.js |
| insertText | 8264 | 1 | — | 0120-giac-3.js |
| wrapValue | 8265 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8268 | 7 | — | 0120-giac-3.js |
| roundHowText | 8276 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8282 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8288 | 1 | — | 0120-giac-3.js |
| sureZeros | 8293 | 5 | — | 0120-giac-3.js |
| farFrom | 8299 | 8 | — | 0120-giac-3.js |
| halfUlp | 8308 | 1 | — | 0120-giac-3.js |
| keptValue | 8316 | 11 | — | 0120-giac-3.js |
| applyUnc | 8329 | 1 | — | 0120-giac-3.js |
| settlePM | 8334 | 1 | — | 0120-giac-3.js |
| settleUnc | 8339 | 23 | — | 0120-giac-3.js |
| pmRight | 8379 | 1 | — | 0120-giac-3.js |
| lossKind | 8380 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8395 | 1 | — | 0120-giac-3.js |
| lossFound | 8399 | 18 | — | 0120-giac-3.js |
| settleLoss | 8419 | 35 | — | 0120-giac-3.js |
| lossPreview | 8456 | 6 | — | 0120-giac-3.js |
| decParts | 8464 | 1 | — | 0120-giac-3.js |
| sigDigits | 8466 | 1 | — | 0120-giac-3.js |
| roundSig | 8468 | 1 | — | 0120-giac-3.js |
| decAgree | 8470 | 1 | — | 0120-giac-3.js |
| curPrecision | 8472 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8476 | 1 | — | 0120-giac-3.js |
| ansBack | 8492 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8510 | 1 | — | 0120-giac-3.js |
| bigGet | 8516 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8519 | 1 | — | 0120-giac-3.js |
| bigTried | 8520 | 1 | — | 0120-giac-3.js |
| hpGet | 8521 | 1 | — | 0120-giac-3.js |
| selUnc | 8525 | 5 | — | 0120-giac-3.js |
| lineUsable | 8531 | 1 | — | 0120-giac-3.js |
| refApprox | 8533 | 7 | — | 0120-giac-3.js |
| refineRefs | 8544 | 36 | — | 0120-giac-3.js |
| askExact | 8590 | 8 | — | 0120-giac-3.js |
| askValue | 8598 | 12 | — | 0120-giac-3.js |
| sameAsShown | 8612 | 23 | — | 0120-giac-3.js |
| knowSure | 8637 | 26 | — | 0120-giac-3.js |
| sureRefs | 8664 | 6 | — | 0120-giac-3.js |
| lineAgain | 8675 | 1 | — | 0120-giac-3.js |
| ungrouped | 8676 | 1 | — | 0120-giac-3.js |
| bigExact | 8677 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8718 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8730 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8736 | 4 | — | 0120-giac-3.js |
| insertResult | 8741 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8780 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8789 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8791 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8797 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8798 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8806 | 1 | — | 0120-giac-3.js |
| renderHistory | 8814 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8853 | 4 | — | 0120-giac-3.js |
| drawOlder | 8857 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8872 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8876 | 12 | — | 0120-giac-3.js |
| historyItem | 8889 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8952 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8978 | 16 | — | 0120-giac-3.js |
| oneItems | 9001 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9002 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9003 | 11 | — | 0120-giac-3.js |
| oneLines | 9014 | 14 | — | 0120-giac-3.js |
| edgeFade | 9030 | 6 | — | 0120-giac-3.js |
| fadeSel | 9040 | 1 | — | 0120-giac-3.js |
| fadesIn | 9041 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9054 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9066 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9097 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9149 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9150 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9158 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9193 | 1 | — | 0120-giac-3.js |
| historyMenu | 9194 | 93 | — | 0120-giac-3.js |
| functionOfX | 9290 | 8 | — | 0120-giac-3.js |
| outerParens | 9299 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9318 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9377 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9387 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9397 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9410 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9415 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9427 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9429 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9442 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9445 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9465 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9471 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9472 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9479 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9509 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9510 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9514 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9532 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9650 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9698 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9889 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9951 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9986 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10007 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11121 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11135 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11138 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11144 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11145 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11162 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11166 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11167 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11179 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11189 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11251 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11291 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11424 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11466 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11473 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11474 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11486 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11487 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11488 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11489 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11495 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11521 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11535 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11542 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11558 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11627 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11669 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11678 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11687 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11696 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11706 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11722 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11730 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11736 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11752 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11757 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11769 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11770 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11772 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11775 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11781 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11794 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11795 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11797 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11804 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11822 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11833 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11838 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11859 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11869 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11879 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11886 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11894 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11895 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11944 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11948 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11958 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12007 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12025 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12026 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12027 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12028 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12031 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12036 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12043 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12046 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12059 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12061 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12072 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12080 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12108 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12110 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12124 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12140 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12174 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12188 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12195 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12196 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12208 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12213 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12375 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12385 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12403 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12412 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12433 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12439 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12460 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12466 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12476 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12491 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12523 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12528 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12567 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12597 | 4 | — | 0150-a-line-of-the.js |
| layers | 12601 | 17 | — | 0150-a-line-of-the.js |
| panel | 12620 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12665 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12740 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12748 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12765 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12816 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12846 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12873 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12878 | 14 | — | 0160-examples.js |
| runStarter | 12892 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12902 | 1 | — | 0160-examples.js |
| useExample | 13044 | 4 | — | 0160-examples.js |
| openExamples | 13048 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13084 | 8 | — | 0170-catalogs.js |
| readCatalog | 13092 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13146 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13154 | 7 | — | 0170-catalogs.js |
| catName | 13202 | 1 | — | 0170-catalogs.js |
| openCatalog | 13364 | 68 | — | 0170-catalogs.js |
| localName | 13437 | 8 | — | 0170-catalogs.js |
| catalogRow | 13445 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13485 | 6 | — | 0170-catalogs.js |
| argSep | 13493 | 1 | — | 0170-catalogs.js |
| syntaxText | 13494 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13505 | 4 | — | 0170-catalogs.js |
| useItem | 13509 | 5 | — | 0170-catalogs.js |
| unitText | 13552 | 5 | — | 0170-catalogs.js |
| loadSugData | 13557 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13564 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13592 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13608 | 15 | — | 0170-catalogs.js |
| unitsIn | 13625 | 14 | — | 0170-catalogs.js |
| unitNote | 13639 | 1 | — | 0170-catalogs.js |
| conversionChips | 13669 | 13 | — | 0170-catalogs.js |
| nameChips | 13684 | 40 | — | 0170-catalogs.js |
| unitCategory | 13725 | 4 | — | 0170-catalogs.js |
| showSuggest | 13729 | 11 | — | 0170-catalogs.js |
| applySuggest | 13741 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13768 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13810 | 62 | — | 0170-catalogs.js |
| argContext | 13878 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13896 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13933 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13965 | 1 | — | 0180-plot.js |
| topParts | 13967 | 12 | — | 0180-plot.js |
| topEquals | 13980 | 9 | — | 0180-plot.js |
| polarText | 13990 | 1 | — | 0180-plot.js |
| lineItems | 13992 | 28 | — | 0180-plot.js |
| equal2dKey | 14024 | 1 | — | 0180-plot.js |
| equal2dFor | 14025 | 9 | — | 0180-plot.js |
| plotItems | 14034 | 7 | — | 0180-plot.js |
| itemDefines | 14044 | 1 | — | 0180-plot.js |
| boxKind | 14059 | 1 | — | 0180-plot.js |
| tRange | 14061 | 1 | — | 0180-plot.js |
| sampleCurve | 14063 | 28 | — | 0180-plot.js |
| marchCells | 14093 | 48 | — | 0180-plot.js |
| gridAxis | 14141 | 1 | — | 0180-plot.js |
| computeImplicit | 14143 | 50 | — | 0180-plot.js |
| implicitWindow | 14194 | 8 | — | 0180-plot.js |
| shownExpr | 14205 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14217 | 1 | — | 0190-sliders.js |
| fkLetters | 14220 | 4 | — | 0190-sliders.js |
| sliderLetters | 14224 | 10 | — | 0190-sliders.js |
| withSliders | 14235 | 4 | — | 0190-sliders.js |
| sliderOf | 14242 | 9 | — | 0190-sliders.js |
| sliderSet | 14251 | 5 | — | 0190-sliders.js |
| sliderValues | 14256 | 5 | — | 0190-sliders.js |
| sliderShown | 14261 | 1 | — | 0190-sliders.js |
| sliderBox | 14264 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14392 | 22 | — | 0190-sliders.js |
| sliderGif | 14416 | 39 | — | 0190-sliders.js |
| frameWithBand | 14456 | 12 | — | 0190-sliders.js |
| closedCurve | 14470 | 6 | — | 0190-sliders.js |
| selfCrossings | 14482 | 35 | — | 0190-sliders.js |
| crossesItself | 14517 | 40 | — | 0190-sliders.js |
| polarCover | 14566 | 42 | — | 0190-sliders.js |
| overlapShare | 14608 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14648 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14679 | 1 | — | 0190-sliders.js |
| curveValue | 14680 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14701 | 23 | — | 0190-sliders.js |
| computeCurves | 14724 | 12 | — | 0190-sliders.js |
| curvesBox | 14737 | 8 | — | 0190-sliders.js |
| drawCurves | 14745 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14765 | 10 | — | 0190-sliders.js |
| openPlot | 14775 | 213 | — | 0190-sliders.js |
| openPlotWith | 14996 | 30 | — | 0190-sliders.js |
| askEngine | 15031 | 4 | — | 0190-sliders.js |
| askNumber | 15040 | 4 | — | 0190-sliders.js |
| askText | 15046 | 1 | — | 0190-sliders.js |
| withoutC | 15050 | 8 | — | 0190-sliders.js |
| applyPending | 15059 | 45 | — | 0190-sliders.js |
| compute | 15104 | 98 | — | 0190-sliders.js |
| autoView | 15202 | 50 | — | 0190-sliders.js |
| ctlRoom | 15253 | 4 | — | 0190-sliders.js |
| withoutRoom | 15258 | 5 | — | 0190-sliders.js |
| gifRoom | 15264 | 5 | — | 0190-sliders.js |
| niceStep | 15269 | 6 | — | 0190-sliders.js |
| fmt | 15276 | 7 | — | 0190-sliders.js |
| gridValues | 15285 | 8 | — | 0190-sliders.js |
| viewOk | 15294 | 4 | — | 0190-sliders.js |
| draw | 15298 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15409 | 27 | — | 0190-sliders.js |
| shortValue | 15438 | 10 | — | 0190-sliders.js |
| zoom | 15448 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15479 | 134 | — | 0190-sliders.js |
| showPoint | 15613 | 22 | — | 0190-sliders.js |
| setItems | 15636 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15668 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15716 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15717 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15722 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15738 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15742 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15743 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15758 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15787 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15801 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15826 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15888 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15893 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15894 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15896 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15900 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 15912 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15926 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 15932 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15941 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15967 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15985 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16009 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16021 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16030 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16033 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16035 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16043 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16063 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16086 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16094 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16096 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16110 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16136 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16138 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16144 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16159 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16167 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16169 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16189 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16212 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16218 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16225 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16247 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16278 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16284 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16294 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16326 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16346 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16348 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16358 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16376 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16384 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16391 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16408 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16420 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16433 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16435 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16440 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16446 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16447 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16449 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16450 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16457 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16467 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16475 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16527 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16532 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16540 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16555 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16587 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16656 | 65 | — | 0230-area.js |
| syncAreaBox | 16722 | 8 | — | 0230-area.js |
| setAreaOpen | 16732 | 11 | — | 0230-area.js |
| revToggled | 16745 | 11 | — | 0230-area.js |
| revFailed | 16764 | 6 | — | 0230-area.js |
| revLit | 16770 | 1 | — | 0230-area.js |
| revTo3d | 16771 | 25 | — | 0230-area.js |
| revHint | 16798 | 13 | — | 0230-area.js |
| revReady | 16813 | 7 | — | 0230-area.js |
| buildShapes | 16824 | 27 | — | 0230-area.js |
| buildShapes2d | 16851 | 1 | — | 0230-area.js |
| drawShape2d | 16854 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16866 | 23 | — | 0230-area.js |
| areaG | 16889 | 1 | — | 0230-area.js |
| areaTyped | 16893 | 1 | — | 0230-area.js |
| areaPairChanged | 16894 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16966 | 16 | — | 0230-area.js |
| findCrossings | 16986 | 44 | — | 0230-area.js |
| crossingsOver | 17033 | 12 | — | 0230-area.js |
| niceNumber | 17047 | 14 | — | 0230-area.js |
| short | 17061 | 1 | — | 0230-area.js |
| splitRoots | 17063 | 8 | — | 0230-area.js |
| computeArea | 17074 | 12 | — | 0230-area.js |
| areaNotDrawn | 17087 | 10 | — | 0230-area.js |
| areaKey | 17098 | 4 | — | 0230-area.js |
| showAreaMode | 17102 | 7 | — | 0230-area.js |
| setAreaMode | 17109 | 11 | — | 0230-area.js |
| revealArea | 17121 | 9 | — | 0230-area.js |
| computeAreaOnly | 17131 | 95 | — | 0230-area.js |
| seriesY | 17228 | 11 | — | 0230-area.js |
| drawArea | 17239 | 88 | — | 0230-area.js |
| fmtK | 17328 | 5 | — | 0230-area.js |
| revState | 17334 | 4 | — | 0230-area.js |
| revUndoable | 17338 | 12 | — | 0230-area.js |
| revRestore | 17350 | 7 | — | 0230-area.js |
| revOpen | 17358 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17377 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17378 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17380 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17385 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17397 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17400 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17413 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17428 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17477 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17484 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17491 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17502 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17525 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17546 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17560 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17570 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17574 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17629 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17631 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17777 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17804 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17895 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18041 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18073 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18086 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18102 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18103 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18105 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18117 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18130 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18137 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18141 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18152 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18358 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18375 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18541 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18559 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18562 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18586 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18606 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18613 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18638 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18651 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18717 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18830 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18865 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18878 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18908 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18930 | 1 | — | 0260-volume.js |
| shapeTo3d | 18932 | 7 | — | 0260-volume.js |
| buildVolume3d | 18939 | 146 | — | 0260-volume.js |
| volumeAuto | 19087 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19099 | 7 | — | 0260-volume.js |
| drawSphere | 19108 | 26 | — | 0260-volume.js |
| clearVolume | 19135 | 8 | — | 0260-volume.js |
| setVolumeShade | 19145 | 15 | — | 0260-volume.js |
| solidNow | 19168 | 7 | — | 0260-volume.js |
| showSolidValues | 19175 | 17 | — | 0260-volume.js |
| solidRefresh | 19193 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19198 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19205 | 30 | — | 0260-volume.js |
| volumeSetup | 19236 | 10 | — | 0260-volume.js |
| realRegion | 19256 | 10 | — | 0260-volume.js |
| findRealRegion | 19266 | 58 | — | 0260-volume.js |
| signChanges | 19325 | 9 | — | 0260-volume.js |
| polar | 19334 | 1 | — | 0260-volume.js |
| regionExpr | 19337 | 6 | — | 0260-volume.js |
| regionNumeric | 19345 | 10 | — | 0260-volume.js |
| regionDigits | 19356 | 1 | — | 0260-volume.js |
| regionExact | 19362 | 1 | — | 0260-volume.js |
| regionIntegral | 19365 | 8 | — | 0260-volume.js |
| aboutValue | 19374 | 1 | — | 0260-volume.js |
| computeVolume | 19377 | 32 | — | 0260-volume.js |
| encOffer | 19412 | 9 | — | 0260-volume.js |
| computeSurface | 19423 | 71 | — | 0260-volume.js |
| encD | 19517 | 1 | — | 0260-volume.js |
| encGrid | 19519 | 5 | — | 0260-volume.js |
| encParts | 19525 | 22 | — | 0260-volume.js |
| encEdge | 19549 | 14 | — | 0260-volume.js |
| nearSimples | 19564 | 12 | — | 0260-volume.js |
| nearSimple | 19576 | 1 | — | 0260-volume.js |
| shiftSq | 19578 | 1 | — | 0260-volume.js |
| encValues | 19580 | 1 | — | 0260-volume.js |
| encRound | 19582 | 39 | — | 0260-volume.js |
| encRect | 19623 | 33 | — | 0260-volume.js |
| encSum | 19658 | 28 | — | 0260-volume.js |
| encNumeric | 19688 | 6 | — | 0260-volume.js |
| encText | 19695 | 12 | — | 0260-volume.js |
| encExpr | 19709 | 13 | — | 0260-volume.js |
| encIntegral | 19724 | 20 | — | 0260-volume.js |
| encRegion | 19747 | 34 | — | 0260-volume.js |
| computeEnclosed | 19782 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19872 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19873 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19886 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19898 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19919 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19921 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20021 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20094 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20111 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20111 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20113 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20121 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20136 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20144 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20150 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20185 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20195 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20207 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20291 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20297 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20306 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20385 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20387 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20396 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20421 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20452 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20518 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20538 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20551 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20562 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20563 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20569 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20627 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20628 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20628 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20629 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20630 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20631 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20632 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20669 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20683 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20684 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20690 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20714 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20723 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20758 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20765 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20768 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20775 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20793 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20800 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20828 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20835 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20840 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20841 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21031 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21044 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21094 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21102 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21118 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21152 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21170 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21171 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21178 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21184 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21196 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21201 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21216 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21235 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21256 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21306 | 10 | — | 0290-3d-plot-1.js |
| labText | 21317 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21320 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21321 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21332 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21347 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21352 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21371 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21386 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21415 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21417 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21419 | 1 | — | 0290-3d-plot-1.js |
| digits | 21421 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21431 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21435 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21442 | 29 | — | 0290-3d-plot-1.js |
| digText | 21472 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21481 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21483 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21485 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21489 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21501 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21581 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21590 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21606 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21613 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21786 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21813 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21842 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21863 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21875 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21888 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21901 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21959 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21962 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21991 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22069 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22100 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22141 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22186 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22193 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22199 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22208 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22213 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22219 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22220 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22221 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22225 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22226 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22227 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22235 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22287 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22311 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22368 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22398 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22431 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22455 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22462 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22521 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22528 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22739 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22758 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22801 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22804 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22805 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22807 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22811 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22817 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22932 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22981 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23001 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23136 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23149 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23206 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23327 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23492 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23535 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23736 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23757 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23759 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23770 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23789 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23820 | 1 | — | 0310-3d-plot-3.js |
| pp | 23822 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23825 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23832 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23842 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23849 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23887 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23927 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23935 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23942 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23972 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23974 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23981 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23998 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24012 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24087 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24202 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24272 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24301 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24354 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24379 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24438 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24450 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24702 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24706 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25493 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25506 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25527 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25558 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25778 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25779 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25781 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25790 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25791 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25793 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25796 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25797 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25803 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25814 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25815 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25828 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25861 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25875 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25895 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25918 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25942 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25962 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25979 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25984 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25990 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26004 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26005 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26022 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26048 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26062 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26086 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26099 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26126 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26669 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26675 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26679 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26680 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26681 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26687 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26706 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26764 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26768 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26774 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26782 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26795 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27000 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27057 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27060 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27063 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27064 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27065 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27091 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27098 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27110 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27119 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27139 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27162 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27168 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27172 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27191 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27229 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27273 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27307 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27309 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27310 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27316 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27318 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27330 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27343 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27355 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27366 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27385 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27398 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27420 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27427 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27439 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27444 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27489 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27517 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27532 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27580 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27828 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27853 | 14 | — | 0380-user-definitions.js |
| noteNames | 27868 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27887 | 8 | — | 0380-user-definitions.js |
| noArgument | 27896 | 1 | — | 0380-user-definitions.js |
| savedForm | 27898 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27903 | 30 | — | 0380-user-definitions.js |
| renameDef | 27937 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27948 | 5 | — | 0380-user-definitions.js |
| defsNow | 27986 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27992 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28008 | 1 | — | 0380-user-definitions.js |
| openDefs | 28009 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28164 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28172 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28191 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28219 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28229 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28230 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28239 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28250 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28260 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28304 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28325 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28337 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28350 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28363 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28364 | 28 | — | 0400-history-search-selection.js |
| selKey | 28397 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28398 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28422 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28447 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28455 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28484 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28492 | 12 | — | 0400-history-search-selection.js |
| selMore | 28504 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28577 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28582 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28594 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28595 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28611 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28620 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28650 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28664 | 7 | — | 0410-memory-keys.js |
| showMemory | 28671 | 11 | — | 0410-memory-keys.js |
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
