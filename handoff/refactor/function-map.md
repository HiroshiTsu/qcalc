# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,170、ページの関数の一番上の関数 1,799、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24709 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32834 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31871 | 684 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26129 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5732 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33744 | 255 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24453 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27583 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29681 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14778 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36598 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18155 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26798 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23538 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9701 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20844 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34890 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22531 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21616 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18378 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12216 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23330 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31467 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28012 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18942 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34586 | 146 | tools | 0480-tools-1.js |
| revShells | 17634 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17898 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5038 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15482 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12386 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1872 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2867 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1694 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11443 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1879 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2372 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28193 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8816 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2834 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28306 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31743 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1876 | 57 | 2 | keepLine, releaseKept |
| histSel | 1854 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1881 | 8 | 2 | liveCell, liveCellOff |
| page | 2163 | 8 | 2 | setPage, settingsChanged |
| sugData | 13528 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1856 | 5 | 2 | memAdd, memOp |
| backupTip | 38791 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1854 | 4 | 2 | closeNews, showNews |
| fromBand | 1882 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5661 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5661 | 3 | 2 | commit, commitWork |
| skinTip | 38856 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1854 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1881 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1952 | 2 | 2 | autoFold, foldKeys |
| refitT | 852 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 936 | 1 | 2 | openSettings, saveSettings |
| livePending | 1880 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3587 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5661 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12875 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13528 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37489 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38099 | 1 | 2 | fileSaved, saveText |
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
| digitsSeen | 29103 | 4 | 1 | digitsMark |
| histReveal | 1885 | 3 | 1 | revealHistLine |
| pinch | 2012 | 3 | 1 | bindPinch |
| engineName | 37003 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1880 | 2 | 1 | showPreview |
| progEl | 2544 | 2 | 1 | progBand |
| rpnEl | 2744 | 2 | 1 | rpnPaint |
| previewTimer | 3587 | 2 | 1 | exprChanged |
| busyTimer | 5661 | 2 | 1 | commitWork |
| flashTimer | 6025 | 2 | 1 | flashRecorded |
| iRad | 15893 | 2 | 1 | computeCurveSolid |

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
| showUnitLine | 5511 | 25 | — | 0100-giac-1.js |
| showPreview | 5544 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5556 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5557 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5558 | 39 | — | 0100-giac-1.js |
| inchHint | 5600 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5614 | 1 | — | 0100-giac-1.js |
| symbolNote | 5617 | 21 | — | 0100-giac-1.js |
| inNote | 5639 | 4 | — | 0100-giac-1.js |
| inchNote | 5643 | 10 | — | 0100-giac-1.js |
| cutMessage | 5654 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5676 | 1 | — | 0100-giac-1.js |
| fieldStep | 5677 | 1 | — | 0100-giac-1.js |
| later | 5678 | 1 | — | 0100-giac-1.js |
| waits | 5679 | 1 | — | 0100-giac-1.js |
| commit | 5700 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5719 | 7 | — | 0100-giac-1.js |
| exactCame | 5729 | 3 | — | 0100-giac-1.js |
| commitWork | 5732 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6017 | 1 | — | 0100-giac-1.js |
| keptStale | 6018 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6022 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6026 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6036 | 12 | — | 0100-giac-1.js |
| keepLine | 6048 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6089 | 20 | — | 0100-giac-1.js |
| releaseKept | 6111 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6143 | 1 | — | 0100-giac-1.js |
| keptCut | 6150 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6201 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6226 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6259 | 16 | — | 0100-giac-1.js |
| definitionKept | 6277 | 23 | — | 0100-giac-1.js |
| definitionMade | 6300 | 11 | — | 0100-giac-1.js |
| setInput | 6311 | 12 | — | 0100-giac-1.js |
| hasAns | 6329 | 1 | — | 0110-giac-2.js |
| ansResolved | 6330 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6351 | 7 | — | 0110-giac-2.js |
| announce | 6383 | 7 | — | 0110-giac-2.js |
| formBoxes | 6416 | 1 | — | 0110-giac-2.js |
| cfRow | 6418 | 1 | — | 0110-giac-2.js |
| cfCol | 6419 | 1 | — | 0110-giac-2.js |
| cfOp | 6420 | 1 | — | 0110-giac-2.js |
| cfBig | 6421 | 1 | — | 0110-giac-2.js |
| cfT | 6422 | 1 | — | 0110-giac-2.js |
| cfLbl | 6423 | 1 | — | 0110-giac-2.js |
| textWidth | 6523 | 1 | — | 0110-giac-2.js |
| cfTeX | 6525 | 1 | — | 0110-giac-2.js |
| renderTeX | 6526 | 4 | — | 0110-giac-2.js |
| scanBox | 6534 | 11 | — | 0110-giac-2.js |
| boxText | 6546 | 5 | — | 0110-giac-2.js |
| asUnknown | 6554 | 5 | — | 0110-giac-2.js |
| formUnknown | 6562 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6564 | 9 | — | 0110-giac-2.js |
| formVar | 6574 | 5 | — | 0110-giac-2.js |
| formValue | 6579 | 10 | — | 0110-giac-2.js |
| eqNames | 6590 | 4 | — | 0110-giac-2.js |
| countEq | 6594 | 1 | — | 0110-giac-2.js |
| formProblems | 6596 | 36 | — | 0110-giac-2.js |
| formMissing | 6633 | 9 | — | 0110-giac-2.js |
| openForm | 6643 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6766 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6828 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6852 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6902 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6906 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6941 | 7 | — | 0110-giac-2.js |
| showCellPos | 6948 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6953 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6982 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6992 | 1 | — | 0110-giac-2.js |
| buildEquations | 6993 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7027 | 2 | — | 0110-giac-2.js |
| removeEquation | 7029 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7040 | 6 | — | 0110-giac-2.js |
| eqSide | 7047 | 5 | — | 0110-giac-2.js |
| solveExpr | 7052 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7066 | 4 | — | 0110-giac-2.js |
| closeForm | 7070 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7082 | 4 | — | 0110-giac-2.js |
| focusBox | 7089 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7098 | 11 | — | 0110-giac-2.js |
| formEnter | 7112 | 17 | — | 0110-giac-2.js |
| formChanged | 7129 | 68 | — | 0110-giac-2.js |
| revealResult | 7201 | 14 | — | 0110-giac-2.js |
| formInsert | 7216 | 17 | — | 0110-giac-2.js |
| formCalculate | 7233 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7266 | 8 | — | 0110-giac-2.js |
| formRestore | 7274 | 8 | — | 0110-giac-2.js |
| formRemember | 7283 | 19 | — | 0110-giac-2.js |
| keepDraft | 7305 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7310 | 5 | — | 0110-giac-2.js |
| formStep | 7316 | 14 | — | 0110-giac-2.js |
| formClear | 7330 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7341 | 23 | — | 0110-giac-2.js |
| matrixCells | 7365 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7375 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7388 | 8 | — | 0110-giac-2.js |
| tableIn | 7405 | 18 | — | 0110-giac-2.js |
| splitRow | 7423 | 1 | — | 0110-giac-2.js |
| pasteValue | 7439 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7447 | 10 | — | 0110-giac-2.js |
| pastedValues | 7458 | 7 | — | 0110-giac-2.js |
| pastedCells | 7466 | 8 | — | 0110-giac-2.js |
| pasteText | 7476 | 6 | — | 0110-giac-2.js |
| clipApi | 7485 | 1 | — | 0110-giac-2.js |
| clipShow | 7488 | 4 | — | 0110-giac-2.js |
| clipLook | 7492 | 8 | — | 0110-giac-2.js |
| clipPaste | 7500 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7513 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7582 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7591 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7620 | 27 | — | 0110-giac-2.js |
| parseBlock | 7648 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7662 | 21 | — | 0110-giac-2.js |
| formPaste | 7683 | 28 | — | 0110-giac-2.js |
| splitTop | 7713 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7724 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7767 | 9 | — | 0110-giac-2.js |
| hasX | 7782 | 1 | — | 0110-giac-2.js |
| r6 | 7783 | 1 | — | 0110-giac-2.js |
| eqVars | 7784 | 4 | — | 0110-giac-2.js |
| formGraphable | 7788 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7808 | 12 | — | 0110-giac-2.js |
| around | 7820 | 1 | — | 0110-giac-2.js |
| pairText | 7821 | 1 | — | 0110-giac-2.js |
| formGraph | 7822 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7906 | 11 | — | 0120-giac-3.js |
| plotSystem | 7918 | 15 | — | 0120-giac-3.js |
| matrixRows | 7944 | 15 | — | 0120-giac-3.js |
| graphRoute | 7959 | 39 | — | 0120-giac-3.js |
| graphOf | 7998 | 23 | — | 0120-giac-3.js |
| graphLabel | 8022 | 2 | — | 0120-giac-3.js |
| plottable | 8029 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8038 | 1 | — | 0120-giac-3.js |
| beforeClose | 8040 | 4 | — | 0120-giac-3.js |
| selectBox | 8046 | 17 | — | 0120-giac-3.js |
| firstPart | 8065 | 1 | — | 0120-giac-3.js |
| referenceParts | 8079 | 1 | — | 0120-giac-3.js |
| referenceText | 8080 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8081 | 1 | — | 0120-giac-3.js |
| lineRefs | 8083 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8084 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8111 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8133 | 1 | — | 0120-giac-3.js |
| asValue | 8136 | 1 | — | 0120-giac-3.js |
| refsPut | 8138 | 23 | — | 0120-giac-3.js |
| putAns | 8167 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8178 | 1 | — | 0120-giac-3.js |
| isOwnName | 8189 | 1 | — | 0120-giac-3.js |
| ansApart | 8190 | 1 | — | 0120-giac-3.js |
| ansFixed | 8191 | 12 | — | 0120-giac-3.js |
| ansNot | 8203 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8217 | 1 | — | 0120-giac-3.js |
| hasConstant | 8250 | 4 | — | 0120-giac-3.js |
| rowValue | 8255 | 9 | — | 0120-giac-3.js |
| insertText | 8268 | 1 | — | 0120-giac-3.js |
| wrapValue | 8269 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8272 | 7 | — | 0120-giac-3.js |
| roundHowText | 8280 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8286 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8292 | 1 | — | 0120-giac-3.js |
| sureZeros | 8297 | 5 | — | 0120-giac-3.js |
| farFrom | 8303 | 8 | — | 0120-giac-3.js |
| halfUlp | 8312 | 1 | — | 0120-giac-3.js |
| keptValue | 8320 | 10 | — | 0120-giac-3.js |
| applyUnc | 8332 | 1 | — | 0120-giac-3.js |
| settlePM | 8337 | 1 | — | 0120-giac-3.js |
| settleUnc | 8342 | 23 | — | 0120-giac-3.js |
| pmRight | 8382 | 1 | — | 0120-giac-3.js |
| lossKind | 8383 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8398 | 1 | — | 0120-giac-3.js |
| lossFound | 8402 | 18 | — | 0120-giac-3.js |
| settleLoss | 8422 | 35 | — | 0120-giac-3.js |
| lossPreview | 8459 | 6 | — | 0120-giac-3.js |
| decParts | 8467 | 1 | — | 0120-giac-3.js |
| sigDigits | 8469 | 1 | — | 0120-giac-3.js |
| roundSig | 8471 | 1 | — | 0120-giac-3.js |
| decAgree | 8473 | 1 | — | 0120-giac-3.js |
| curPrecision | 8475 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8479 | 1 | — | 0120-giac-3.js |
| ansBack | 8495 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8513 | 1 | — | 0120-giac-3.js |
| bigGet | 8519 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8522 | 1 | — | 0120-giac-3.js |
| bigTried | 8523 | 1 | — | 0120-giac-3.js |
| hpGet | 8524 | 1 | — | 0120-giac-3.js |
| selUnc | 8528 | 5 | — | 0120-giac-3.js |
| lineUsable | 8534 | 1 | — | 0120-giac-3.js |
| refApprox | 8536 | 7 | — | 0120-giac-3.js |
| refineRefs | 8547 | 36 | — | 0120-giac-3.js |
| askExact | 8593 | 8 | — | 0120-giac-3.js |
| askValue | 8601 | 12 | — | 0120-giac-3.js |
| sameAsShown | 8615 | 23 | — | 0120-giac-3.js |
| knowSure | 8640 | 26 | — | 0120-giac-3.js |
| sureRefs | 8667 | 6 | — | 0120-giac-3.js |
| lineAgain | 8678 | 1 | — | 0120-giac-3.js |
| ungrouped | 8679 | 1 | — | 0120-giac-3.js |
| bigExact | 8680 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8721 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8733 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8739 | 4 | — | 0120-giac-3.js |
| insertResult | 8744 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8783 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8792 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8794 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8800 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8801 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8809 | 1 | — | 0120-giac-3.js |
| renderHistory | 8817 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8856 | 4 | — | 0120-giac-3.js |
| drawOlder | 8860 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8875 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8879 | 12 | — | 0120-giac-3.js |
| historyItem | 8892 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8955 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8981 | 16 | — | 0120-giac-3.js |
| oneItems | 9004 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9005 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9006 | 11 | — | 0120-giac-3.js |
| oneLines | 9017 | 14 | — | 0120-giac-3.js |
| edgeFade | 9033 | 6 | — | 0120-giac-3.js |
| fadeSel | 9043 | 1 | — | 0120-giac-3.js |
| fadesIn | 9044 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9057 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9069 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9100 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9152 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9153 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9161 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9196 | 1 | — | 0120-giac-3.js |
| historyMenu | 9197 | 93 | — | 0120-giac-3.js |
| functionOfX | 9293 | 8 | — | 0120-giac-3.js |
| outerParens | 9302 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9321 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9380 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9390 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9400 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9413 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9418 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9430 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9432 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9445 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9448 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9468 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9474 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9475 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9482 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9512 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9513 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9517 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9535 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9653 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9701 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9892 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9954 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9989 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10010 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11124 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11138 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11141 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11147 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11148 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11165 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11169 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11170 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11182 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11192 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11254 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11294 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11427 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11469 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11476 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11477 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11489 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11490 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11491 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11492 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11498 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11524 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11538 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11545 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11561 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11630 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11672 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11681 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11690 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11699 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11709 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11725 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11733 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11739 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11755 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11760 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11772 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11773 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11775 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11778 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11784 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11797 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11798 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11800 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11807 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11825 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11836 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11841 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11862 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11872 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11882 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11889 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11897 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11898 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11947 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11951 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11961 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12010 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12028 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12029 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12030 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12031 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12034 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12039 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12046 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12049 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12062 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12064 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12075 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12083 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12111 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12113 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12127 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12143 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12177 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12191 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12198 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12199 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12211 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12216 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12378 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12388 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12406 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12415 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12436 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12442 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12463 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12469 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12479 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12494 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12526 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12531 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12570 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12600 | 4 | — | 0150-a-line-of-the.js |
| layers | 12604 | 17 | — | 0150-a-line-of-the.js |
| panel | 12623 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12668 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12743 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12751 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12768 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12819 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12849 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12876 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12881 | 14 | — | 0160-examples.js |
| runStarter | 12895 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12905 | 1 | — | 0160-examples.js |
| useExample | 13047 | 4 | — | 0160-examples.js |
| openExamples | 13051 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13087 | 8 | — | 0170-catalogs.js |
| readCatalog | 13095 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13149 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13157 | 7 | — | 0170-catalogs.js |
| catName | 13205 | 1 | — | 0170-catalogs.js |
| openCatalog | 13367 | 68 | — | 0170-catalogs.js |
| localName | 13440 | 8 | — | 0170-catalogs.js |
| catalogRow | 13448 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13488 | 6 | — | 0170-catalogs.js |
| argSep | 13496 | 1 | — | 0170-catalogs.js |
| syntaxText | 13497 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13508 | 4 | — | 0170-catalogs.js |
| useItem | 13512 | 5 | — | 0170-catalogs.js |
| unitText | 13555 | 5 | — | 0170-catalogs.js |
| loadSugData | 13560 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13567 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13595 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13611 | 15 | — | 0170-catalogs.js |
| unitsIn | 13628 | 14 | — | 0170-catalogs.js |
| unitNote | 13642 | 1 | — | 0170-catalogs.js |
| conversionChips | 13672 | 13 | — | 0170-catalogs.js |
| nameChips | 13687 | 40 | — | 0170-catalogs.js |
| unitCategory | 13728 | 4 | — | 0170-catalogs.js |
| showSuggest | 13732 | 11 | — | 0170-catalogs.js |
| applySuggest | 13744 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13771 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13813 | 62 | — | 0170-catalogs.js |
| argContext | 13881 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13899 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13936 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13968 | 1 | — | 0180-plot.js |
| topParts | 13970 | 12 | — | 0180-plot.js |
| topEquals | 13983 | 9 | — | 0180-plot.js |
| polarText | 13993 | 1 | — | 0180-plot.js |
| lineItems | 13995 | 28 | — | 0180-plot.js |
| equal2dKey | 14027 | 1 | — | 0180-plot.js |
| equal2dFor | 14028 | 9 | — | 0180-plot.js |
| plotItems | 14037 | 7 | — | 0180-plot.js |
| itemDefines | 14047 | 1 | — | 0180-plot.js |
| boxKind | 14062 | 1 | — | 0180-plot.js |
| tRange | 14064 | 1 | — | 0180-plot.js |
| sampleCurve | 14066 | 28 | — | 0180-plot.js |
| marchCells | 14096 | 48 | — | 0180-plot.js |
| gridAxis | 14144 | 1 | — | 0180-plot.js |
| computeImplicit | 14146 | 50 | — | 0180-plot.js |
| implicitWindow | 14197 | 8 | — | 0180-plot.js |
| shownExpr | 14208 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14220 | 1 | — | 0190-sliders.js |
| fkLetters | 14223 | 4 | — | 0190-sliders.js |
| sliderLetters | 14227 | 10 | — | 0190-sliders.js |
| withSliders | 14238 | 4 | — | 0190-sliders.js |
| sliderOf | 14245 | 9 | — | 0190-sliders.js |
| sliderSet | 14254 | 5 | — | 0190-sliders.js |
| sliderValues | 14259 | 5 | — | 0190-sliders.js |
| sliderShown | 14264 | 1 | — | 0190-sliders.js |
| sliderBox | 14267 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14395 | 22 | — | 0190-sliders.js |
| sliderGif | 14419 | 39 | — | 0190-sliders.js |
| frameWithBand | 14459 | 12 | — | 0190-sliders.js |
| closedCurve | 14473 | 6 | — | 0190-sliders.js |
| selfCrossings | 14485 | 35 | — | 0190-sliders.js |
| crossesItself | 14520 | 40 | — | 0190-sliders.js |
| polarCover | 14569 | 42 | — | 0190-sliders.js |
| overlapShare | 14611 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14651 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14682 | 1 | — | 0190-sliders.js |
| curveValue | 14683 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14704 | 23 | — | 0190-sliders.js |
| computeCurves | 14727 | 12 | — | 0190-sliders.js |
| curvesBox | 14740 | 8 | — | 0190-sliders.js |
| drawCurves | 14748 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14768 | 10 | — | 0190-sliders.js |
| openPlot | 14778 | 213 | — | 0190-sliders.js |
| openPlotWith | 14999 | 30 | — | 0190-sliders.js |
| askEngine | 15034 | 4 | — | 0190-sliders.js |
| askNumber | 15043 | 4 | — | 0190-sliders.js |
| askText | 15049 | 1 | — | 0190-sliders.js |
| withoutC | 15053 | 8 | — | 0190-sliders.js |
| applyPending | 15062 | 45 | — | 0190-sliders.js |
| compute | 15107 | 98 | — | 0190-sliders.js |
| autoView | 15205 | 50 | — | 0190-sliders.js |
| ctlRoom | 15256 | 4 | — | 0190-sliders.js |
| withoutRoom | 15261 | 5 | — | 0190-sliders.js |
| gifRoom | 15267 | 5 | — | 0190-sliders.js |
| niceStep | 15272 | 6 | — | 0190-sliders.js |
| fmt | 15279 | 7 | — | 0190-sliders.js |
| gridValues | 15288 | 8 | — | 0190-sliders.js |
| viewOk | 15297 | 4 | — | 0190-sliders.js |
| draw | 15301 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15412 | 27 | — | 0190-sliders.js |
| shortValue | 15441 | 10 | — | 0190-sliders.js |
| zoom | 15451 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15482 | 134 | — | 0190-sliders.js |
| showPoint | 15616 | 22 | — | 0190-sliders.js |
| setItems | 15639 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15671 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15719 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15720 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15725 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15741 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15745 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15746 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15761 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15790 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15804 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15829 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15891 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15896 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15897 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15899 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15903 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 15915 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15929 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 15935 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15944 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15970 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15988 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16012 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16024 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16033 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16036 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16038 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16046 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16066 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16089 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16097 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16099 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16113 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16139 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16141 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16147 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16162 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16170 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16172 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16192 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16215 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16221 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16228 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16250 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16281 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16287 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16297 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16329 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16349 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16351 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16361 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16379 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16387 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16394 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16411 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16423 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16436 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16438 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16443 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16449 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16450 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16452 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16453 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16460 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16470 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16478 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16530 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16535 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16543 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16558 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16590 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16659 | 65 | — | 0230-area.js |
| syncAreaBox | 16725 | 8 | — | 0230-area.js |
| setAreaOpen | 16735 | 11 | — | 0230-area.js |
| revToggled | 16748 | 11 | — | 0230-area.js |
| revFailed | 16767 | 6 | — | 0230-area.js |
| revLit | 16773 | 1 | — | 0230-area.js |
| revTo3d | 16774 | 25 | — | 0230-area.js |
| revHint | 16801 | 13 | — | 0230-area.js |
| revReady | 16816 | 7 | — | 0230-area.js |
| buildShapes | 16827 | 27 | — | 0230-area.js |
| buildShapes2d | 16854 | 1 | — | 0230-area.js |
| drawShape2d | 16857 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16869 | 23 | — | 0230-area.js |
| areaG | 16892 | 1 | — | 0230-area.js |
| areaTyped | 16896 | 1 | — | 0230-area.js |
| areaPairChanged | 16897 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16969 | 16 | — | 0230-area.js |
| findCrossings | 16989 | 44 | — | 0230-area.js |
| crossingsOver | 17036 | 12 | — | 0230-area.js |
| niceNumber | 17050 | 14 | — | 0230-area.js |
| short | 17064 | 1 | — | 0230-area.js |
| splitRoots | 17066 | 8 | — | 0230-area.js |
| computeArea | 17077 | 12 | — | 0230-area.js |
| areaNotDrawn | 17090 | 10 | — | 0230-area.js |
| areaKey | 17101 | 4 | — | 0230-area.js |
| showAreaMode | 17105 | 7 | — | 0230-area.js |
| setAreaMode | 17112 | 11 | — | 0230-area.js |
| revealArea | 17124 | 9 | — | 0230-area.js |
| computeAreaOnly | 17134 | 95 | — | 0230-area.js |
| seriesY | 17231 | 11 | — | 0230-area.js |
| drawArea | 17242 | 88 | — | 0230-area.js |
| fmtK | 17331 | 5 | — | 0230-area.js |
| revState | 17337 | 4 | — | 0230-area.js |
| revUndoable | 17341 | 12 | — | 0230-area.js |
| revRestore | 17353 | 7 | — | 0230-area.js |
| revOpen | 17361 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17380 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17381 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17383 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17388 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17400 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17403 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17416 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17431 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17480 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17487 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17494 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17505 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17528 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17549 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17563 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17573 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17577 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17632 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17634 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17780 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17807 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17898 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18044 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18076 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18089 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18105 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18106 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18108 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18120 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18133 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18140 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18144 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18155 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18361 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18378 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18544 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18562 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18565 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18589 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18609 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18616 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18641 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18654 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18720 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18833 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18868 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18881 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18911 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18933 | 1 | — | 0260-volume.js |
| shapeTo3d | 18935 | 7 | — | 0260-volume.js |
| buildVolume3d | 18942 | 146 | — | 0260-volume.js |
| volumeAuto | 19090 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19102 | 7 | — | 0260-volume.js |
| drawSphere | 19111 | 26 | — | 0260-volume.js |
| clearVolume | 19138 | 8 | — | 0260-volume.js |
| setVolumeShade | 19148 | 15 | — | 0260-volume.js |
| solidNow | 19171 | 7 | — | 0260-volume.js |
| showSolidValues | 19178 | 17 | — | 0260-volume.js |
| solidRefresh | 19196 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19201 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19208 | 30 | — | 0260-volume.js |
| volumeSetup | 19239 | 10 | — | 0260-volume.js |
| realRegion | 19259 | 10 | — | 0260-volume.js |
| findRealRegion | 19269 | 58 | — | 0260-volume.js |
| signChanges | 19328 | 9 | — | 0260-volume.js |
| polar | 19337 | 1 | — | 0260-volume.js |
| regionExpr | 19340 | 6 | — | 0260-volume.js |
| regionNumeric | 19348 | 10 | — | 0260-volume.js |
| regionDigits | 19359 | 1 | — | 0260-volume.js |
| regionExact | 19365 | 1 | — | 0260-volume.js |
| regionIntegral | 19368 | 8 | — | 0260-volume.js |
| aboutValue | 19377 | 1 | — | 0260-volume.js |
| computeVolume | 19380 | 32 | — | 0260-volume.js |
| encOffer | 19415 | 9 | — | 0260-volume.js |
| computeSurface | 19426 | 71 | — | 0260-volume.js |
| encD | 19520 | 1 | — | 0260-volume.js |
| encGrid | 19522 | 5 | — | 0260-volume.js |
| encParts | 19528 | 22 | — | 0260-volume.js |
| encEdge | 19552 | 14 | — | 0260-volume.js |
| nearSimples | 19567 | 12 | — | 0260-volume.js |
| nearSimple | 19579 | 1 | — | 0260-volume.js |
| shiftSq | 19581 | 1 | — | 0260-volume.js |
| encValues | 19583 | 1 | — | 0260-volume.js |
| encRound | 19585 | 39 | — | 0260-volume.js |
| encRect | 19626 | 33 | — | 0260-volume.js |
| encSum | 19661 | 28 | — | 0260-volume.js |
| encNumeric | 19691 | 6 | — | 0260-volume.js |
| encText | 19698 | 12 | — | 0260-volume.js |
| encExpr | 19712 | 13 | — | 0260-volume.js |
| encIntegral | 19727 | 20 | — | 0260-volume.js |
| encRegion | 19750 | 34 | — | 0260-volume.js |
| computeEnclosed | 19785 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19875 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19876 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19889 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19901 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19922 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19924 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20024 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20097 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20114 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20114 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20116 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20124 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20139 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20147 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20153 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20188 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20198 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20210 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20294 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20300 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20309 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20388 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20390 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20399 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20424 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20455 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20521 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20541 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20554 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20565 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20566 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20572 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20630 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20631 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20631 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20632 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20633 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20634 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20635 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20672 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20686 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20687 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20693 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20717 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20726 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20761 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20768 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20771 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20778 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20796 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20803 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20831 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20838 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20843 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20844 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21034 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21047 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21097 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21105 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21121 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21155 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21173 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21174 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21181 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21187 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21199 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21204 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21219 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21238 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21259 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21309 | 10 | — | 0290-3d-plot-1.js |
| labText | 21320 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21323 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21324 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21335 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21350 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21355 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21374 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21389 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21418 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21420 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21422 | 1 | — | 0290-3d-plot-1.js |
| digits | 21424 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21434 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21438 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21445 | 29 | — | 0290-3d-plot-1.js |
| digText | 21475 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21484 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21486 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21488 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21492 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21504 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21584 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21593 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21609 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21616 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21789 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21816 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21845 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21866 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21878 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21891 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21904 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21962 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21965 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21994 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22072 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22103 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22144 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22189 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22196 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22202 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22211 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22216 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22222 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22223 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22224 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22228 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22229 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22230 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22238 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22290 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22314 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22371 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22401 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22434 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22458 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22465 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22524 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22531 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22742 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22761 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22804 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22807 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22808 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22810 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22814 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22820 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22935 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22984 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23004 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23139 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23152 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23209 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23330 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23495 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23538 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23739 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23760 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23762 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23773 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23792 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23823 | 1 | — | 0310-3d-plot-3.js |
| pp | 23825 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23828 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23835 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23845 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23852 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23890 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23930 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23938 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23945 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23975 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23977 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23984 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24001 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24015 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24090 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24205 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24275 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24304 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24357 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24382 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24441 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24453 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24705 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24709 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25496 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25509 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25530 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25561 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25781 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25782 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25784 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25793 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25794 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25796 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25799 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25800 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25806 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25817 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25818 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25831 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25864 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25878 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25898 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25921 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25945 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25965 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25982 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25987 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25993 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26007 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26008 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26025 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26051 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26065 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26089 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26102 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26129 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26672 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26678 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26682 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26683 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26684 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26690 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26709 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26767 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26771 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26777 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26785 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26798 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27003 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27060 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27063 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27066 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27067 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27068 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27094 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27101 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27113 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27122 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27142 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27165 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27171 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27175 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27194 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27232 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27276 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27310 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27312 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27313 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27319 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27321 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27333 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27346 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27358 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27369 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27388 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27401 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27423 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27430 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27442 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27447 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27492 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27520 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27535 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27583 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27831 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27856 | 14 | — | 0380-user-definitions.js |
| noteNames | 27871 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27890 | 8 | — | 0380-user-definitions.js |
| noArgument | 27899 | 1 | — | 0380-user-definitions.js |
| savedForm | 27901 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27906 | 30 | — | 0380-user-definitions.js |
| renameDef | 27940 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27951 | 5 | — | 0380-user-definitions.js |
| defsNow | 27989 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27995 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28011 | 1 | — | 0380-user-definitions.js |
| openDefs | 28012 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28167 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28175 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28194 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28222 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28232 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28233 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28242 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28253 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28263 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28307 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28328 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28340 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28353 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28366 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28367 | 28 | — | 0400-history-search-selection.js |
| selKey | 28400 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28401 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28425 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28450 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28458 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28487 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28495 | 12 | — | 0400-history-search-selection.js |
| selMore | 28507 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28580 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28585 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28597 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28598 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28614 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28623 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28653 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28667 | 7 | — | 0410-memory-keys.js |
| showMemory | 28674 | 10 | — | 0410-memory-keys.js |
| memOp | 28690 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28709 | 1 | — | 0410-memory-keys.js |
| memRecall | 28718 | 3 | — | 0410-memory-keys.js |
| memAdd | 28723 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28793 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28807 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28824 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28829 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28846 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28856 | 5 | — | 0420-what-is-new.js |
| CARDS | 28863 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28871 | 5 | — | 0420-what-is-new.js |
| closeNews | 28878 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28879 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28923 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28946 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28947 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28950 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28961 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28963 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28992 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29002 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29007 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29016 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29066 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29068 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29084 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29094 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29104 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29112 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29114 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29135 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29157 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29175 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29184 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29201 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29204 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29210 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29219 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29229 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29240 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29265 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29269 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29276 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29297 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29298 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29312 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29318 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29324 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29339 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29443 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29450 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29478 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29484 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29493 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29500 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29507 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29509 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29515 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29520 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29525 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29526 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29527 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29536 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29541 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29552 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29559 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29583 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29586 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29603 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29634 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29641 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29644 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29647 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29651 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29662 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29681 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29903 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29920 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29922 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29930 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29934 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29941 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29950 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29957 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29964 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 29987 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29988 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29992 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30004 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30018 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30080 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30113 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30200 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30213 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30250 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30252 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30254 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30257 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30264 | 1 | — | 0440-everyday-calculations.js |
| grown | 30267 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30269 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30348 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30350 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30389 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30396 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30398 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30399 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30401 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30401 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30403 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30405 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30408 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30412 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30412 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30414 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30415 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30416 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30418 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30420 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30433 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30437 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30438 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30442 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30501 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30511 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30521 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30619 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30693 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30742 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30819 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30863 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30873 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30933 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30940 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30942 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30962 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30963 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30964 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30966 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30969 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30970 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31016 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31031 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31035 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31041 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31047 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31094 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31110 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31112 | 5 | — | 0460-statistics-1.js |
| statNum | 31118 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31133 | 5 | — | 0460-statistics-1.js |
| statVal | 31142 | 4 | — | 0460-statistics-1.js |
| statPlain | 31154 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31165 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31177 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31189 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31202 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31209 | 4 | — | 0460-statistics-1.js |
| statMedian | 31219 | 1 | — | 0460-statistics-1.js |
| statSum | 31223 | 5 | — | 0460-statistics-1.js |
| statOne | 31229 | 17 | — | 0460-statistics-1.js |
| allSame | 31249 | 1 | — | 0460-statistics-1.js |
| statLine | 31252 | 17 | — | 0460-statistics-1.js |
| statR2 | 31271 | 10 | — | 0460-statistics-1.js |
| statModels | 31282 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31399 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31413 | 1 | — | 0460-statistics-1.js |
| notePut | 31414 | 1 | — | 0460-statistics-1.js |
| noteSum | 31415 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31416 | 21 | — | 0460-statistics-1.js |
| slipKey | 31465 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31467 | 155 | — | 0460-statistics-1.js |
| importDecode | 31637 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31655 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31676 | 7 | — | 0460-statistics-1.js |
| importParse | 31684 | 33 | — | 0460-statistics-1.js |
| importFailText | 31717 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31730 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31745 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31821 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31845 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31851 | 2 | — | 0460-statistics-1.js |
| noteWord | 31855 | 1 | — | 0460-statistics-1.js |
| noteUses | 31857 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31871 | 684 | statImport | 0460-statistics-1.js |
| statLgamma | 32560 | 9 | — | 0470-statistics-2.js |
| DISTS | 32570 | 7 | — | 0470-statistics-2.js |
| distCheck | 32579 | 7 | — | 0470-statistics-2.js |
| distPdf | 32587 | 14 | — | 0470-statistics-2.js |
| distMoments | 32622 | 7 | — | 0470-statistics-2.js |
| distRange | 32629 | 8 | — | 0470-statistics-2.js |
| distExpr | 32643 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32660 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32703 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32731 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32747 | 8 | — | 0470-statistics-2.js |
| tickNum | 32755 | 1 | — | 0470-statistics-2.js |
| binStep | 32759 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32770 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32772 | 1 | — | 0470-statistics-2.js |
| statsNow | 32778 | 1 | — | 0470-statistics-2.js |
| statsWith | 32785 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32797 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32820 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32834 | 747 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33585 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33591 | 5 | — | 0470-statistics-2.js |
| unitKind | 33606 | 1 | — | 0470-statistics-2.js |
| convUnits | 33609 | 1 | — | 0470-statistics-2.js |
| unitShort | 33611 | 1 | — | 0470-statistics-2.js |
| unitName | 33613 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33615 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33616 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33618 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33620 | 4 | — | 0470-statistics-2.js |
| plainText | 33630 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33632 | 6 | — | 0470-statistics-2.js |
| currencySign | 33639 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33646 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33648 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33651 | 1 | — | 0470-statistics-2.js |
| unitParts | 33653 | 12 | — | 0470-statistics-2.js |
| unitWords | 33666 | 1 | — | 0470-statistics-2.js |
| unitFind | 33668 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33690 | 33 | — | 0470-statistics-2.js |
| openConverter | 33725 | 5 | — | 0470-statistics-2.js |
| convertPane | 33737 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33744 | 255 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34205 | 1 | — | 0480-tools-1.js |
| toolMatches | 34206 | 6 | — | 0480-tools-1.js |
| toolTexts | 34217 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34230 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34239 | 4 | — | 0480-tools-1.js |
| toolMoment | 34248 | 1 | — | 0480-tools-1.js |
| toolCopy | 34249 | 1 | — | 0480-tools-1.js |
| toolKeep | 34250 | 1 | — | 0480-tools-1.js |
| toolMemo | 34252 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34253 | 1 | — | 0480-tools-1.js |
| itApi | 34254 | 8 | — | 0480-tools-1.js |
| loadCAD | 34263 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34269 | 4 | — | 0480-tools-1.js |
| cadApi | 34273 | 12 | — | 0480-tools-1.js |
| openCAD | 34285 | 4 | — | 0480-tools-1.js |
| pickCad | 34291 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34316 | 8 | — | 0480-tools-1.js |
| cadArrived | 34324 | 26 | — | 0480-tools-1.js |
| loadAR | 34351 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34354 | 4 | — | 0480-tools-1.js |
| arApi | 34360 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34367 | 3 | — | 0480-tools-1.js |
| loadTech | 34373 | 4 | — | 0480-tools-1.js |
| jsonOf | 34377 | 1 | — | 0480-tools-1.js |
| techApi | 34378 | 23 | — | 0480-tools-1.js |
| openTech | 34401 | 3 | — | 0480-tools-1.js |
| openToolLine | 34405 | 1 | — | 0480-tools-1.js |
| itKindOf | 34410 | 17 | — | 0480-tools-1.js |
| itWork | 34427 | 4 | — | 0480-tools-1.js |
| itPreview | 34432 | 8 | — | 0480-tools-1.js |
| itCommit | 34441 | 13 | — | 0480-tools-1.js |
| updateItBand | 34457 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34473 | 3 | — | 0480-tools-1.js |
| useTool | 34476 | 11 | — | 0480-tools-1.js |
| toolRow | 34487 | 5 | — | 0480-tools-1.js |
| openTools | 34492 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34558 | 2 | — | 0480-tools-1.js |
| PV | 34561 | 23 | — | 0480-tools-1.js |
| PHYS | 34586 | 146 | — | 0480-tools-1.js |
| sigDigits | 34733 | 8 | — | 0480-tools-1.js |
| sigRound | 34745 | 17 | — | 0480-tools-1.js |
| unitShow | 34763 | 1 | — | 0480-tools-1.js |
| supNum | 34764 | 1 | — | 0480-tools-1.js |
| unitDim | 34767 | 8 | — | 0480-tools-1.js |
| closedExpr | 34778 | 1 | — | 0480-tools-1.js |
| physValue | 34779 | 16 | — | 0480-tools-1.js |
| physParse | 34796 | 6 | — | 0480-tools-1.js |
| physAsk | 34815 | 1 | — | 0480-tools-1.js |
| physGate | 34817 | 21 | — | 0480-tools-1.js |
| physSolve | 34838 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34890 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35087 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35088 | 1 | — | 0480-tools-1.js |
| prRng | 35091 | 5 | — | 0480-tools-1.js |
| prGcd | 35096 | 1 | — | 0480-tools-1.js |
| prQ | 35097 | 1 | — | 0480-tools-1.js |
| prQtext | 35098 | 1 | — | 0480-tools-1.js |
| prPoly | 35101 | 9 | — | 0480-tools-1.js |
| prMake | 35111 | 75 | — | 0480-tools-1.js |
| prSteps | 35187 | 1 | — | 0480-tools-1.js |
| prAsk | 35188 | 6 | — | 0480-tools-1.js |
| prAnswer | 35195 | 8 | — | 0480-tools-1.js |
| prParts | 35204 | 7 | — | 0480-tools-1.js |
| prJudge | 35212 | 23 | — | 0480-tools-1.js |
| prHint | 35236 | 11 | — | 0480-tools-1.js |
| prRedo | 35247 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35248 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35249 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35253 | 2 | — | 0480-tools-1.js |
| prIsIT | 35255 | 1 | — | 0480-tools-1.js |
| prSub | 35256 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35257 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35258 | 76 | — | 0480-tools-1.js |
| prAskIT | 35334 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35360 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35372 | 18 | — | 0480-tools-1.js |
| prHintIT | 35391 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35419 | 32 | — | 0480-tools-1.js |
| itGoName | 35567 | 6 | — | 0490-tools-2.js |
| itGo | 35573 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35578 | 23 | — | 0490-tools-2.js |
| openITIndex | 35601 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35615 | 13 | — | 0490-tools-2.js |
| prPrint | 35628 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35638 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35748 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35832 | 1 | — | 0490-tools-2.js |
| cardOf | 35841 | 1 | — | 0490-tools-2.js |
| levelName | 35842 | 1 | — | 0490-tools-2.js |
| openLearn | 35843 | 30 | — | 0490-tools-2.js |
| cardGraph | 35874 | 37 | — | 0490-tools-2.js |
| cardExample | 35915 | 18 | — | 0490-tools-2.js |
| cardSection | 35933 | 1 | — | 0490-tools-2.js |
| symLearned | 35950 | 1 | — | 0490-tools-2.js |
| symDictInto | 35951 | 25 | — | 0490-tools-2.js |
| symExample | 35980 | 7 | — | 0490-tools-2.js |
| symSlider | 35988 | 28 | — | 0490-tools-2.js |
| openSymCard | 36017 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36044 | 33 | — | 0490-tools-2.js |
| openCard | 36078 | 34 | — | 0490-tools-2.js |
| autoArgs | 36113 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36114 | 27 | — | 0490-tools-2.js |
| keyWhere | 36145 | 8 | — | 0490-tools-2.js |
| howShown | 36153 | 1 | — | 0490-tools-2.js |
| howGo | 36154 | 1 | — | 0490-tools-2.js |
| howRow | 36155 | 9 | — | 0490-tools-2.js |
| cardForLine | 36165 | 24 | — | 0490-tools-2.js |
| cardKeys | 36190 | 1 | — | 0490-tools-2.js |
| cardHow | 36195 | 7 | — | 0490-tools-2.js |
| lsE | 36203 | 1 | — | 0490-tools-2.js |
| lsS | 36204 | 1 | — | 0490-tools-2.js |
| ownText | 36206 | 1 | — | 0490-tools-2.js |
| lessonFill | 36217 | 10 | — | 0490-tools-2.js |
| prHow | 36229 | 1 | — | 0490-tools-2.js |
| unitSheet | 36232 | 10 | — | 0490-tools-2.js |
| newestLine | 36245 | 1 | — | 0490-tools-2.js |
| openToolId | 36246 | 1 | — | 0490-tools-2.js |
| open3dTry | 36247 | 7 | — | 0490-tools-2.js |
| needLine | 36254 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36255 | 36 | — | 0490-tools-2.js |
| openAppCard | 36291 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36310 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36315 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36323 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36335 | 8 | — | 0500-lists.js |
| openLists | 36343 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36367 | 2 | — | 0510-result-actions.js |
| copyActs | 36369 | 1 | — | 0510-result-actions.js |
| valueSheet | 36370 | 6 | — | 0510-result-actions.js |
| resultSheet | 36384 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36397 | 7 | — | 0510-result-actions.js |
| keepResult | 36412 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36422 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36598 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36806 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36848 | 1 | — | 0520-settings.js |
| updateChips | 36849 | 12 | — | 0520-settings.js |
| fitBar | 36869 | 6 | — | 0520-settings.js |
| fitEntry | 36894 | 27 | — | 0520-settings.js |
| fieldInSight | 36923 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36933 | 10 | — | 0520-settings.js |
| precisionOther | 36944 | 6 | — | 0520-settings.js |
| cycle | 36950 | 7 | — | 0520-settings.js |
| quickNow | 36961 | 1 | — | 0520-settings.js |
| quickSheet | 36962 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36984 | 6 | — | 0520-settings.js |
| saveSettings | 36995 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37013 | 5 | — | 0530-about.js |
| shareApp | 37019 | 6 | — | 0530-about.js |
| sendFeedback | 37027 | 9 | — | 0530-about.js |
| openAbout | 37036 | 51 | — | 0530-about.js |
| loadLicenses | 37088 | 10 | — | 0530-about.js |
| openLicenses | 37098 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37127 | 1 | — | 0540-pro.js |
| proPrompt | 37133 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37170 | 5 | — | 0540-pro.js |
| openTerms | 37178 | 1 | — | 0540-pro.js |
| cautionLine | 37184 | 4 | — | 0540-pro.js |
| joinSentences | 37189 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37194 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37206 | 1 | — | 0540-pro.js |
| PRO_LINE | 37208 | 24 | — | 0540-pro.js |
| PRO_INFO | 37233 | 32 | — | 0540-pro.js |
| proFeatures | 37269 | 7 | — | 0540-pro.js |
| proIco | 37299 | 6 | — | 0540-pro.js |
| freeFeatures | 37306 | 6 | — | 0540-pro.js |
| openPro | 37312 | 7 | — | 0540-pro.js |
| proStrip | 37323 | 18 | — | 0540-pro.js |
| fillPro | 37341 | 78 | — | 0540-pro.js |
| buyPro | 37419 | 4 | — | 0540-pro.js |
| restorePro | 37423 | 5 | — | 0540-pro.js |
| proChanged | 37429 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37445 | 30 | — | 0550-export.js |
| plainNumber | 37480 | 4 | — | 0550-export.js |
| clearHistImport | 37492 | 4 | histImport | 0550-export.js |
| importHistory | 37496 | 6 | histImport | 0550-export.js |
| csvContext | 37517 | 6 | — | 0550-export.js |
| readContext | 37523 | 13 | — | 0550-export.js |
| mapSnapshot | 37536 | 1 | — | 0550-export.js |
| fitFormOk | 37541 | 1 | — | 0550-export.js |
| histArith | 37542 | 1 | — | 0550-export.js |
| histValueOk | 37543 | 1 | — | 0550-export.js |
| saysExact | 37546 | 1 | — | 0550-export.js |
| keptValueOk | 37547 | 1 | — | 0550-export.js |
| histDec | 37555 | 1 | — | 0550-export.js |
| histKindCell | 37563 | 1 | — | 0550-export.js |
| histValueCell | 37571 | 1 | — | 0550-export.js |
| histSolFits | 37574 | 9 | — | 0550-export.js |
| histValueFits | 37586 | 21 | — | 0550-export.js |
| histToolFromFile | 37611 | 15 | — | 0550-export.js |
| exprForm | 37630 | 1 | — | 0550-export.js |
| histKeyExpr | 37631 | 1 | — | 0550-export.js |
| histFromComma | 37633 | 7 | — | 0550-export.js |
| histFromFile | 37644 | 6 | — | 0550-export.js |
| histExprFromFile | 37653 | 4 | — | 0550-export.js |
| histMinute | 37659 | 1 | — | 0550-export.js |
| histFileSame | 37672 | 23 | — | 0550-export.js |
| histAnswerKey | 37698 | 6 | — | 0550-export.js |
| histSameLine | 37707 | 2 | — | 0550-export.js |
| renumberRead | 37713 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37728 | 6 | — | 0550-export.js |
| parseHistoryFile | 37735 | 94 | — | 0550-export.js |
| histCsvKey | 37854 | 1 | — | 0550-export.js |
| readHistoryFile | 37863 | 85 | histPinned | 0550-export.js |
| historyFileText | 37952 | 1 | — | 0550-export.js |
| exportHistory | 37955 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37979 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37984 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37992 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38002 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38008 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38017 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38035 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38065 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38088 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38100 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38111 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38149 | 7 | — | 0570-back-pause.js |
| resetKeys | 38160 | 5 | — | 0570-back-pause.js |
| resetSheet | 38165 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38190 | 12 | — | 0570-back-pause.js |
| undoReady | 38204 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38208 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38210 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38213 | 7 | — | 0570-back-pause.js |
| resetAll | 38220 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38250 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38259 | 23 | — | 0570-back-pause.js |
| defsOf | 38282 | 1 | — | 0570-back-pause.js |
| namesGone | 38284 | 10 | — | 0570-back-pause.js |
| putBackLater | 38297 | 7 | — | 0570-back-pause.js |
| lostSheet | 38306 | 10 | — | 0570-back-pause.js |
| resetUndo | 38316 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38377 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38386 | 4 | — | 0570-back-pause.js |
| plainObj | 38390 | 1 | — | 0570-back-pause.js |
| keptInner | 38392 | 1 | — | 0570-back-pause.js |
| nameOk | 38394 | 1 | — | 0570-back-pause.js |
| textOk | 38395 | 1 | — | 0570-back-pause.js |
| defVarOk | 38396 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38397 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38400 | 2 | — | 0570-back-pause.js |
| backupValue | 38403 | 57 | — | 0570-back-pause.js |
| backupCheck | 38463 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38512 | 4 | — | 0570-back-pause.js |
| utf8Size | 38537 | 10 | — | 0570-back-pause.js |
| megabytes | 38547 | 1 | — | 0570-back-pause.js |
| groupedInt | 38548 | 1 | — | 0570-back-pause.js |
| backupOver | 38550 | 35 | — | 0570-back-pause.js |
| backupData | 38586 | 24 | — | 0570-back-pause.js |
| backupExport | 38610 | 31 | — | 0570-back-pause.js |
| backupSaved | 38642 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38656 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38674 | 13 | — | 0570-back-pause.js |
| backupArrived | 38688 | 7 | — | 0570-back-pause.js |
| backupSheet | 38696 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38726 | 1 | — | 0570-back-pause.js |
| defineEach | 38728 | 13 | — | 0570-back-pause.js |
| backupApply | 38741 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38792 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38793 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38826 | 3 | — | 0580-boot.js |
| activeSkin | 38829 | 1 | — | 0580-boot.js |
| skinFace | 38831 | 6 | — | 0580-boot.js |
| openSettingAt | 38838 | 8 | — | 0580-boot.js |
| openThemes | 38847 | 5 | — | 0580-boot.js |
| closeSkinTip | 38857 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38858 | 21 | skinTip | 0580-boot.js |
| tellBars | 38882 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38892 | 7 | — | 0580-boot.js |
| addKeyHint | 38900 | 4 | — | 0580-boot.js |
| syncKeyHints | 38904 | 6 | — | 0580-boot.js |
| fitKeyHints | 38912 | 13 | — | 0580-boot.js |
| applyTheme | 38926 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38957 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38982 | 19 | — | 0580-boot.js |
| chooseLanguage | 39004 | 5 | — | 0580-boot.js |
| langAutoLabel | 39010 | 5 | — | 0580-boot.js |
| langAutoNote | 39015 | 1 | — | 0580-boot.js |
| setLanguage | 39016 | 25 | — | 0580-boot.js |
| boot | 39065 | 29 | — | 0580-boot.js |
| startupMark | 39099 | 8 | — | 0580-boot.js |
| startEngine | 39107 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
