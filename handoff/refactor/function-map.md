# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,039、ページの関数の一番上の関数 1,787、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24579 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32704 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31720 | 684 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25996 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5710 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33614 | 255 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24323 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27450 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29527 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14662 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36467 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18025 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26665 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23408 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9668 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20714 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34759 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22401 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21486 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18248 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23200 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12101 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31316 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27847 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18812 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34456 | 146 | tools | 0480-tools-1.js |
| revShells | 17504 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17768 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5020 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15366 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12270 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1862 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2857 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1684 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11410 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1869 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2362 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28028 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8784 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2824 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28141 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31592 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1866 | 57 | 2 | keepLine, releaseKept |
| histSel | 1844 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1871 | 8 | 2 | liveCell, liveCellOff |
| page | 2153 | 8 | 2 | setPage, settingsChanged |
| sugData | 13412 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1846 | 5 | 2 | memAdd, memOp |
| backupTip | 38660 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1844 | 4 | 2 | closeNews, showNews |
| fromBand | 1872 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5639 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5639 | 3 | 2 | commit, commitWork |
| skinTip | 38725 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1844 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1871 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1942 | 2 | 2 | autoFold, foldKeys |
| refitT | 849 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 933 | 1 | 2 | openSettings, saveSettings |
| livePending | 1870 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3577 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5639 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12759 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13412 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37358 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 37968 | 1 | 2 | fileSaved, saveText |
| S | 898 | 81 | 1 | openSettings |
| NF | 965 | 46 | 1 | applyNumFmt |
| commaMode | 965 | 30 | 1 | applyNumFmt |
| engineReady | 3577 | 11 | 1 | startEngine |
| ansNos | 1702 | 10 | 1 | setAnsNos |
| PRO | 1244 | 6 | 1 | proChanged |
| dualKeys | 2362 | 6 | 1 | applyDualKeys |
| keysFolded | 2406 | 6 | 1 | foldKeys |
| rpnKeys | 2317 | 5 | 1 | buildKeypad |
| histTouching | 1885 | 4 | 1 | histTouchEnd |
| digitsSeen | 28941 | 4 | 1 | digitsMark |
| histReveal | 1875 | 3 | 1 | revealHistLine |
| pinch | 2002 | 3 | 1 | bindPinch |
| engineName | 36872 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1870 | 2 | 1 | showPreview |
| progEl | 2534 | 2 | 1 | progBand |
| rpnEl | 2734 | 2 | 1 | rpnPaint |
| previewTimer | 3577 | 2 | 1 | exprChanged |
| busyTimer | 5639 | 2 | 1 | commitWork |
| flashTimer | 6003 | 2 | 1 | flashRecorded |
| iRad | 15772 | 2 | 1 | computeCurveSolid |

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
| textMax | 827 | 1 | — | 0040-settings.js |
| clampText | 828 | 1 | — | 0040-settings.js |
| textFactor | 829 | 1 | — | 0040-settings.js |
| textScale | 830 | 1 | — | 0040-settings.js |
| histScale | 831 | 1 | — | 0040-settings.js |
| wrapMode | 839 | 1 | — | 0040-settings.js |
| wrapChars | 840 | 1 | — | 0040-settings.js |
| applyWrap | 841 | 5 | — | 0040-settings.js |
| applyTextSize | 850 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 866 | 5 | refitT | 0040-settings.js |
| setTextFactor | 873 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 947 | 4 | — | 0050-number-format.js |
| localeFormat | 954 | 11 | — | 0050-number-format.js |
| groupLike | 972 | 14 | — | 0050-number-format.js |
| applyNumFmt | 987 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1019 | 14 | — | 0050-number-format.js |
| isDigit | 1033 | 1 | — | 0050-number-format.js |
| ungroupDots | 1039 | 5 | — | 0050-number-format.js |
| unApart | 1047 | 1 | — | 0050-number-format.js |
| toInternal | 1048 | 12 | — | 0050-number-format.js |
| basedPoint | 1061 | 1 | — | 0050-number-format.js |
| toDisplay | 1066 | 1 | — | 0050-number-format.js |
| answerDisplay | 1068 | 1 | — | 0050-number-format.js |
| withSigns | 1069 | 7 | — | 0050-number-format.js |
| displayed | 1076 | 8 | — | 0050-number-format.js |
| mathSource | 1101 | 13 | — | 0050-number-format.js |
| commaMath | 1115 | 17 | — | 0050-number-format.js |
| decSign | 1133 | 1 | — | 0050-number-format.js |
| digitSpaces | 1145 | 27 | — | 0050-number-format.js |
| groupedRun | 1175 | 11 | — | 0050-number-format.js |
| barsProblem | 1189 | 5 | — | 0050-number-format.js |
| formatProblem | 1195 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1245 | 8 | — | 0060-pro.js |
| proOffered | 1253 | 1 | — | 0060-pro.js |
| hasPro | 1254 | 1 | — | 0060-pro.js |
| proGate | 1325 | 6 | — | 0060-pro.js |
| maxPrecision | 1331 | 1 | — | 0060-pro.js |
| try3dLeft | 1341 | 4 | — | 0060-pro.js |
| can3d | 1345 | 1 | — | 0060-pro.js |
| may3d | 1347 | 1 | — | 0060-pro.js |
| open3dOk | 1349 | 6 | — | 0060-pro.js |
| startTry3d | 1355 | 6 | — | 0060-pro.js |
| endTry3d | 1362 | 7 | — | 0060-pro.js |
| showTry3d | 1369 | 1 | — | 0060-pro.js |
| trycadLeft | 1374 | 1 | — | 0060-pro.js |
| trycadMark | 1378 | 1 | — | 0060-pro.js |
| trycadWasOn | 1379 | 1 | — | 0060-pro.js |
| cadOk | 1380 | 12 | — | 0060-pro.js |
| endTrycad | 1392 | 6 | — | 0060-pro.js |
| left3d | 1400 | 6 | — | 0060-pro.js |
| reviewApi | 1430 | 4 | — | 0060-pro.js |
| reviewRec | 1434 | 1 | — | 0060-pro.js |
| installTime | 1442 | 6 | — | 0060-pro.js |
| reviewWhy | 1449 | 22 | — | 0060-pro.js |
| reviewMoment | 1472 | 6 | — | 0060-pro.js |
| askReview | 1478 | 6 | — | 0060-pro.js |
| reviewNote | 1484 | 1 | — | 0060-pro.js |
| noteUse | 1490 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1495 | 9 | — | 0060-pro.js |
| reviewDone | 1505 | 7 | — | 0060-pro.js |
| decimalsOnly | 1519 | 1 | — | 0060-pro.js |
| withFraction | 1521 | 1 | — | 0060-pro.js |
| optsFor | 1522 | 4 | — | 0060-pro.js |
| addNotes | 1529 | 4 | — | 0060-pro.js |
| exactBeside | 1536 | 4 | — | 0060-pro.js |
| plainerForms | 1540 | 18 | — | 0060-pro.js |
| engineOpts | 1558 | 7 | — | 0060-pro.js |
| timeLimit | 1589 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1607 | 14 | — | 0070-history.js |
| histLineCheck | 1649 | 16 | — | 0070-history.js |
| validAnsNo | 1665 | 1 | — | 0070-history.js |
| histNoOf | 1683 | 1 | — | 0070-history.js |
| numberLines | 1686 | 6 | histNo | 0070-history.js |
| ansSkip | 1701 | 1 | — | 0070-history.js |
| setAnsNos | 1710 | 4 | ansNos | 0070-history.js |
| ansOf | 1716 | 13 | — | 0070-history.js |
| ansFollowHistory | 1731 | 9 | — | 0070-history.js |
| ansOfNow | 1741 | 7 | — | 0070-history.js |
| keepAsAns | 1750 | 15 | — | 0070-history.js |
| ansAgain | 1765 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1788 | 6 | — | 0070-history.js |
| ansNowAt | 1795 | 6 | — | 0070-history.js |
| toAsk | 1816 | 1 | — | 0070-history.js |
| askUses | 1817 | 16 | — | 0070-history.js |
| saveHistoryNow | 1834 | 1 | — | 0070-history.js |
| trimHistory | 1837 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1896 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1902 | 1 | — | 0080-elements-1.js |
| histUser | 1903 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1904 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1930 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1945 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1956 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1978 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1984 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2003 | 1 | — | 0080-elements-1.js |
| pinchApply | 2006 | 9 | — | 0080-elements-1.js |
| freezeLong | 2019 | 9 | — | 0080-elements-1.js |
| thawLong | 2028 | 1 | — | 0080-elements-1.js |
| bindPinch | 2029 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2139 | 1 | — | 0080-elements-1.js |
| makeKey | 2178 | 46 | — | 0080-elements-1.js |
| bindPress | 2227 | 25 | — | 0080-elements-1.js |
| openVarPop | 2255 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2267 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2273 | 1 | — | 0080-elements-1.js |
| symPage | 2277 | 23 | — | 0080-elements-1.js |
| symFields | 2301 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2318 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2364 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2387 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2388 | 12 | — | 0080-elements-1.js |
| foldKeys | 2407 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2423 | 35 | — | 0080-elements-1.js |
| setPage | 2458 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2471 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2484 | 9 | — | 0080-elements-1.js |
| progOn | 2504 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2505 | 4 | — | 0080-elements-1.js |
| progType | 2510 | 7 | — | 0080-elements-1.js |
| progInt | 2518 | 5 | — | 0080-elements-1.js |
| progParts | 2523 | 11 | — | 0080-elements-1.js |
| progBand | 2535 | 10 | progEl | 0080-elements-1.js |
| progSave | 2545 | 1 | — | 0080-elements-1.js |
| rpnClean | 2561 | 10 | — | 0080-elements-1.js |
| rpnItem | 2572 | 8 | — | 0080-elements-1.js |
| rpnLine | 2581 | 1 | — | 0080-elements-1.js |
| rpnFill | 2583 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2590 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2597 | 1 | — | 0080-elements-1.js |
| rpnSave | 2599 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2600 | 1 | — | 0080-elements-1.js |
| rpnKey | 2604 | 7 | — | 0080-elements-1.js |
| rpnArg | 2614 | 14 | — | 0080-elements-1.js |
| rpnWork | 2631 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2641 | 1 | — | 0080-elements-1.js |
| rpnTake | 2642 | 16 | — | 0080-elements-1.js |
| rpnOp | 2658 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2683 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2694 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2705 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2711 | 7 | — | 0080-elements-1.js |
| rpnShown | 2722 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2735 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2764 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2767 | 6 | — | 0080-elements-1.js |
| progRefresh | 2774 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2779 | 37 | — | 0080-elements-1.js |
| offerUndo | 2825 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2830 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2848 | 6 | — | 0080-elements-1.js |
| nfOpts | 2858 | 1 | — | 0080-elements-1.js |
| tgt | 2862 | 1 | — | 0080-elements-1.js |
| boxed | 2862 | 1 | — | 0080-elements-1.js |
| targetChanged | 2865 | 1 | — | 0080-elements-1.js |
| boxSelected | 2867 | 1 | — | 0080-elements-1.js |
| stepOver | 2869 | 1 | — | 0080-elements-1.js |
| insert | 2870 | 34 | — | 0080-elements-1.js |
| naturalKey | 2909 | 17 | — | 0080-elements-1.js |
| naturalMove | 2928 | 11 | — | 0080-elements-1.js |
| mlOn | 2947 | 1 | — | 0080-elements-1.js |
| mlSetup | 2958 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2989 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2991 | 1 | — | 0080-elements-1.js |
| mlFromField | 2995 | 22 | — | 0080-elements-1.js |
| mlPlain | 3017 | 5 | — | 0080-elements-1.js |
| mlChanged | 3024 | 9 | — | 0080-elements-1.js |
| mlText | 3033 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3034 | 2 | — | 0080-elements-1.js |
| mlWords | 3037 | 5 | — | 0080-elements-1.js |
| mlInsert | 3043 | 14 | — | 0080-elements-1.js |
| mlAction | 3058 | 8 | — | 0080-elements-1.js |
| action | 3066 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3156 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3275 | 14 | — | 0080-elements-1.js |
| autosize | 3289 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3311 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3318 | 15 | — | 0080-elements-1.js |
| revealX | 3333 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3356 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3391 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3392 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3428 | 1 | — | 0086-key-modes.js |
| kmParen | 3430 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3436 | 5 | — | 0086-key-modes.js |
| kmBuild | 3441 | 12 | — | 0086-key-modes.js |
| firstModes | 3454 | 5 | — | 0086-key-modes.js |
| kmTitle | 3459 | 1 | — | 0086-key-modes.js |
| kmChoose | 3460 | 5 | — | 0086-key-modes.js |
| kmSet | 3465 | 4 | — | 0086-key-modes.js |
| kmSync | 3470 | 23 | — | 0086-key-modes.js |
| kmLeave | 3494 | 1 | — | 0086-key-modes.js |
| focusExpr | 3495 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3509 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3528 | 9 | — | 0090-elements-2.js |
| givenExpr | 3544 | 23 | — | 0090-elements-2.js |
| normalizeField | 3567 | 7 | — | 0090-elements-2.js |
| noteField | 3584 | 9 | — | 0090-elements-2.js |
| stepField | 3593 | 13 | — | 0090-elements-2.js |
| syncTyping | 3608 | 1 | — | 0090-elements-2.js |
| exprChanged | 3609 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3630 | 1 | — | 0090-elements-2.js |
| asRead | 3631 | 1 | — | 0090-elements-2.js |
| treeProblem | 3633 | 23 | — | 0090-elements-2.js |
| isOpen | 3657 | 1 | — | 0090-elements-2.js |
| updateMathView | 3661 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3694 | 9 | — | 0090-elements-2.js |
| mathMarks | 3706 | 9 | — | 0090-elements-2.js |
| naturalSource | 3719 | 8 | — | 0090-elements-2.js |
| revealAt | 3727 | 10 | — | 0090-elements-2.js |
| revealIn | 3738 | 5 | — | 0090-elements-2.js |
| inputNotes | 3789 | 72 | — | 0090-elements-2.js |
| withNotes | 3863 | 10 | — | 0090-elements-2.js |
| previewFor | 3875 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3900 | 9 | — | 0090-elements-2.js |
| previewRefs | 3912 | 9 | — | 0090-elements-2.js |
| stopPreview | 3923 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3924 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3963 | 17 | — | 0090-elements-2.js |
| resultOf | 3982 | 1 | — | 0090-elements-2.js |
| shownText | 3983 | 6 | — | 0090-elements-2.js |
| displayResult | 3989 | 7 | — | 0090-elements-2.js |
| copyResultText | 3998 | 5 | — | 0090-elements-2.js |
| latexOf | 4006 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4040 | 20 | — | 0090-elements-2.js |
| ungroupText | 4062 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4068 | 4 | — | 0090-elements-2.js |
| resultText | 4072 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4083 | 40 | — | 0090-elements-2.js |
| supText | 4136 | 1 | — | 0090-elements-2.js |
| topApprox | 4138 | 13 | — | 0090-elements-2.js |
| answerWords | 4154 | 6 | — | 0090-elements-2.js |
| resultLines | 4161 | 7 | — | 0090-elements-2.js |
| hasUnits | 4169 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4175 | 7 | — | 0090-elements-2.js |
| numberNodes | 4185 | 41 | — | 0090-elements-2.js |
| plainInto | 4227 | 14 | — | 0090-elements-2.js |
| groupText | 4247 | 14 | — | 0090-elements-2.js |
| mathWords | 4265 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4329 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4360 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4397 | 7 | — | 0090-elements-2.js |
| showResult | 4404 | 20 | — | 0090-elements-2.js |
| showReply | 4424 | 1 | — | 0090-elements-2.js |
| fitLines | 4427 | 33 | — | 0090-elements-2.js |
| isMathWord | 4463 | 1 | — | 0090-elements-2.js |
| mathResult | 4466 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4677 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4678 | 6 | — | 0090-elements-2.js |
| argName | 4764 | 8 | — | 0090-elements-2.js |
| argNames | 4772 | 1 | — | 0090-elements-2.js |
| kindText | 4773 | 7 | — | 0090-elements-2.js |
| localMessage | 4782 | 16 | — | 0090-elements-2.js |
| sayable | 4806 | 1 | — | 0090-elements-2.js |
| POLE | 4807 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4808 | 1 | — | 0090-elements-2.js |
| typedCall | 4810 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4814 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4825 | 1 | — | 0100-giac-1.js |
| casKind | 4829 | 4 | — | 0100-giac-1.js |
| lateReply | 4833 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4835 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4848 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4849 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4859 | 7 | — | 0100-giac-1.js |
| casHint | 4867 | 13 | — | 0100-giac-1.js |
| casLoad | 4883 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4887 | 9 | — | 0100-giac-1.js |
| casFailText | 4898 | 1 | — | 0100-giac-1.js |
| casPlain | 4905 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4906 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4911 | 6 | — | 0100-giac-1.js |
| casChecks | 4920 | 1 | — | 0100-giac-1.js |
| casSame | 4921 | 1 | — | 0100-giac-1.js |
| casClose | 4921 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4922 | 1 | — | 0100-giac-1.js |
| casCheck | 4922 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4929 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4959 | 21 | — | 0100-giac-1.js |
| casAngled | 4985 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4991 | 16 | — | 0100-giac-1.js |
| casSigned | 5010 | 9 | — | 0100-giac-1.js |
| casTry | 5020 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5168 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5191 | 64 | — | 0100-giac-1.js |
| whyNone | 5256 | 6 | — | 0100-giac-1.js |
| topArgs | 5263 | 10 | — | 0100-giac-1.js |
| orderNote | 5275 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5278 | 1 | — | 0100-giac-1.js |
| engineForm | 5279 | 1 | — | 0100-giac-1.js |
| exactAgain | 5290 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5301 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5339 | 15 | — | 0100-giac-1.js |
| quantityName | 5354 | 1 | — | 0100-giac-1.js |
| dimText | 5356 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5368 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5378 | 11 | — | 0100-giac-1.js |
| targetOf | 5390 | 19 | — | 0100-giac-1.js |
| dimSum | 5410 | 1 | — | 0100-giac-1.js |
| powersOf | 5411 | 1 | — | 0100-giac-1.js |
| sourceOf | 5413 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5432 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5433 | 1 | — | 0100-giac-1.js |
| otherKind | 5434 | 1 | — | 0100-giac-1.js |
| nearKind | 5437 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5489 | 25 | — | 0100-giac-1.js |
| showPreview | 5522 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5534 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5535 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5536 | 39 | — | 0100-giac-1.js |
| inchHint | 5578 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5592 | 1 | — | 0100-giac-1.js |
| symbolNote | 5595 | 21 | — | 0100-giac-1.js |
| inNote | 5617 | 4 | — | 0100-giac-1.js |
| inchNote | 5621 | 10 | — | 0100-giac-1.js |
| cutMessage | 5632 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5654 | 1 | — | 0100-giac-1.js |
| fieldStep | 5655 | 1 | — | 0100-giac-1.js |
| later | 5656 | 1 | — | 0100-giac-1.js |
| waits | 5657 | 1 | — | 0100-giac-1.js |
| commit | 5678 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5697 | 7 | — | 0100-giac-1.js |
| exactCame | 5707 | 3 | — | 0100-giac-1.js |
| commitWork | 5710 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5995 | 1 | — | 0100-giac-1.js |
| keptStale | 5996 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6000 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6004 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6014 | 12 | — | 0100-giac-1.js |
| keepLine | 6026 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6067 | 20 | — | 0100-giac-1.js |
| releaseKept | 6089 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6121 | 1 | — | 0100-giac-1.js |
| keptCut | 6128 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6179 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6204 | 14 | defCount | 0100-giac-1.js |
| saveArgs | 6236 | 16 | — | 0100-giac-1.js |
| definitionMade | 6252 | 27 | — | 0100-giac-1.js |
| setInput | 6279 | 12 | — | 0100-giac-1.js |
| hasAns | 6297 | 1 | — | 0110-giac-2.js |
| ansResolved | 6298 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6319 | 7 | — | 0110-giac-2.js |
| announce | 6351 | 7 | — | 0110-giac-2.js |
| formBoxes | 6384 | 1 | — | 0110-giac-2.js |
| cfRow | 6386 | 1 | — | 0110-giac-2.js |
| cfCol | 6387 | 1 | — | 0110-giac-2.js |
| cfOp | 6388 | 1 | — | 0110-giac-2.js |
| cfBig | 6389 | 1 | — | 0110-giac-2.js |
| cfT | 6390 | 1 | — | 0110-giac-2.js |
| cfLbl | 6391 | 1 | — | 0110-giac-2.js |
| textWidth | 6491 | 1 | — | 0110-giac-2.js |
| cfTeX | 6493 | 1 | — | 0110-giac-2.js |
| renderTeX | 6494 | 4 | — | 0110-giac-2.js |
| scanBox | 6502 | 11 | — | 0110-giac-2.js |
| boxText | 6514 | 5 | — | 0110-giac-2.js |
| asUnknown | 6522 | 5 | — | 0110-giac-2.js |
| formUnknown | 6530 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6532 | 9 | — | 0110-giac-2.js |
| formVar | 6542 | 5 | — | 0110-giac-2.js |
| formValue | 6547 | 10 | — | 0110-giac-2.js |
| eqNames | 6558 | 4 | — | 0110-giac-2.js |
| countEq | 6562 | 1 | — | 0110-giac-2.js |
| formProblems | 6564 | 36 | — | 0110-giac-2.js |
| formMissing | 6601 | 9 | — | 0110-giac-2.js |
| openForm | 6611 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6734 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6796 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6820 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6870 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6874 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6909 | 7 | — | 0110-giac-2.js |
| showCellPos | 6916 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6921 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6950 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6960 | 1 | — | 0110-giac-2.js |
| buildEquations | 6961 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6995 | 2 | — | 0110-giac-2.js |
| removeEquation | 6997 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7008 | 6 | — | 0110-giac-2.js |
| eqSide | 7015 | 5 | — | 0110-giac-2.js |
| solveExpr | 7020 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7034 | 4 | — | 0110-giac-2.js |
| closeForm | 7038 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7050 | 4 | — | 0110-giac-2.js |
| focusBox | 7057 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7066 | 11 | — | 0110-giac-2.js |
| formEnter | 7080 | 17 | — | 0110-giac-2.js |
| formChanged | 7097 | 68 | — | 0110-giac-2.js |
| revealResult | 7169 | 14 | — | 0110-giac-2.js |
| formInsert | 7184 | 17 | — | 0110-giac-2.js |
| formCalculate | 7201 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7234 | 8 | — | 0110-giac-2.js |
| formRestore | 7242 | 8 | — | 0110-giac-2.js |
| formRemember | 7251 | 19 | — | 0110-giac-2.js |
| keepDraft | 7273 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7278 | 5 | — | 0110-giac-2.js |
| formStep | 7284 | 14 | — | 0110-giac-2.js |
| formClear | 7298 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7309 | 23 | — | 0110-giac-2.js |
| matrixCells | 7333 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7343 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7356 | 8 | — | 0110-giac-2.js |
| tableIn | 7373 | 18 | — | 0110-giac-2.js |
| splitRow | 7391 | 1 | — | 0110-giac-2.js |
| pasteValue | 7407 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7415 | 10 | — | 0110-giac-2.js |
| pastedValues | 7426 | 7 | — | 0110-giac-2.js |
| pastedCells | 7434 | 8 | — | 0110-giac-2.js |
| pasteText | 7444 | 6 | — | 0110-giac-2.js |
| clipApi | 7453 | 1 | — | 0110-giac-2.js |
| clipShow | 7456 | 4 | — | 0110-giac-2.js |
| clipLook | 7460 | 8 | — | 0110-giac-2.js |
| clipPaste | 7468 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7481 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7550 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7559 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7588 | 27 | — | 0110-giac-2.js |
| parseBlock | 7616 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7630 | 21 | — | 0110-giac-2.js |
| formPaste | 7651 | 28 | — | 0110-giac-2.js |
| splitTop | 7681 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7692 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7735 | 9 | — | 0110-giac-2.js |
| hasX | 7750 | 1 | — | 0110-giac-2.js |
| r6 | 7751 | 1 | — | 0110-giac-2.js |
| eqVars | 7752 | 4 | — | 0110-giac-2.js |
| formGraphable | 7756 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7776 | 12 | — | 0110-giac-2.js |
| around | 7788 | 1 | — | 0110-giac-2.js |
| pairText | 7789 | 1 | — | 0110-giac-2.js |
| formGraph | 7790 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7874 | 11 | — | 0120-giac-3.js |
| plotSystem | 7886 | 15 | — | 0120-giac-3.js |
| matrixRows | 7912 | 15 | — | 0120-giac-3.js |
| graphRoute | 7927 | 39 | — | 0120-giac-3.js |
| graphOf | 7966 | 23 | — | 0120-giac-3.js |
| graphLabel | 7990 | 2 | — | 0120-giac-3.js |
| plottable | 7997 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8006 | 1 | — | 0120-giac-3.js |
| beforeClose | 8008 | 4 | — | 0120-giac-3.js |
| selectBox | 8014 | 17 | — | 0120-giac-3.js |
| firstPart | 8033 | 1 | — | 0120-giac-3.js |
| referenceParts | 8047 | 1 | — | 0120-giac-3.js |
| referenceText | 8048 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8049 | 1 | — | 0120-giac-3.js |
| lineRefs | 8051 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8052 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8079 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8101 | 1 | — | 0120-giac-3.js |
| asValue | 8104 | 1 | — | 0120-giac-3.js |
| refsPut | 8106 | 23 | — | 0120-giac-3.js |
| putAns | 8135 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8146 | 1 | — | 0120-giac-3.js |
| isOwnName | 8157 | 1 | — | 0120-giac-3.js |
| ansApart | 8158 | 1 | — | 0120-giac-3.js |
| ansFixed | 8159 | 12 | — | 0120-giac-3.js |
| ansNot | 8171 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8185 | 1 | — | 0120-giac-3.js |
| hasConstant | 8218 | 4 | — | 0120-giac-3.js |
| rowValue | 8223 | 9 | — | 0120-giac-3.js |
| insertText | 8236 | 1 | — | 0120-giac-3.js |
| wrapValue | 8237 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8240 | 7 | — | 0120-giac-3.js |
| roundHowText | 8248 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8254 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8260 | 1 | — | 0120-giac-3.js |
| sureZeros | 8265 | 5 | — | 0120-giac-3.js |
| farFrom | 8271 | 8 | — | 0120-giac-3.js |
| halfUlp | 8280 | 1 | — | 0120-giac-3.js |
| keptValue | 8288 | 10 | — | 0120-giac-3.js |
| applyUnc | 8300 | 1 | — | 0120-giac-3.js |
| settlePM | 8305 | 1 | — | 0120-giac-3.js |
| settleUnc | 8310 | 23 | — | 0120-giac-3.js |
| pmRight | 8350 | 1 | — | 0120-giac-3.js |
| lossKind | 8351 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8366 | 1 | — | 0120-giac-3.js |
| lossFound | 8370 | 18 | — | 0120-giac-3.js |
| settleLoss | 8390 | 35 | — | 0120-giac-3.js |
| lossPreview | 8427 | 6 | — | 0120-giac-3.js |
| decParts | 8435 | 1 | — | 0120-giac-3.js |
| sigDigits | 8437 | 1 | — | 0120-giac-3.js |
| roundSig | 8439 | 1 | — | 0120-giac-3.js |
| decAgree | 8441 | 1 | — | 0120-giac-3.js |
| curPrecision | 8443 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8447 | 1 | — | 0120-giac-3.js |
| ansBack | 8463 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8481 | 1 | — | 0120-giac-3.js |
| bigGet | 8487 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8490 | 1 | — | 0120-giac-3.js |
| bigTried | 8491 | 1 | — | 0120-giac-3.js |
| hpGet | 8492 | 1 | — | 0120-giac-3.js |
| selUnc | 8496 | 5 | — | 0120-giac-3.js |
| lineUsable | 8502 | 1 | — | 0120-giac-3.js |
| refApprox | 8504 | 7 | — | 0120-giac-3.js |
| refineRefs | 8515 | 36 | — | 0120-giac-3.js |
| askExact | 8561 | 8 | — | 0120-giac-3.js |
| askValue | 8569 | 12 | — | 0120-giac-3.js |
| sameAsShown | 8583 | 23 | — | 0120-giac-3.js |
| knowSure | 8608 | 26 | — | 0120-giac-3.js |
| sureRefs | 8635 | 6 | — | 0120-giac-3.js |
| lineAgain | 8646 | 1 | — | 0120-giac-3.js |
| ungrouped | 8647 | 1 | — | 0120-giac-3.js |
| bigExact | 8648 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8689 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8701 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8707 | 4 | — | 0120-giac-3.js |
| insertResult | 8712 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8751 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8760 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8762 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8768 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8769 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8777 | 1 | — | 0120-giac-3.js |
| renderHistory | 8785 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8824 | 4 | — | 0120-giac-3.js |
| drawOlder | 8828 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8843 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8847 | 12 | — | 0120-giac-3.js |
| historyItem | 8860 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8923 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8949 | 16 | — | 0120-giac-3.js |
| oneItems | 8972 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8973 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8974 | 11 | — | 0120-giac-3.js |
| oneLines | 8985 | 14 | — | 0120-giac-3.js |
| edgeFade | 9001 | 6 | — | 0120-giac-3.js |
| fadeSel | 9011 | 1 | — | 0120-giac-3.js |
| fadesIn | 9012 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9025 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9037 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9068 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9120 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9121 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9129 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9164 | 1 | — | 0120-giac-3.js |
| historyMenu | 9165 | 93 | — | 0120-giac-3.js |
| functionOfX | 9261 | 8 | — | 0120-giac-3.js |
| outerParens | 9270 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9289 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9348 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9358 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9368 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9381 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9386 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9398 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9400 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9413 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9416 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9436 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9442 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9443 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9450 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9480 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9481 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9485 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9503 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9621 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9668 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9859 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9921 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9956 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9977 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11091 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11105 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11108 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11114 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11115 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11132 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11136 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11137 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11149 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11159 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11221 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11261 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11394 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11436 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11443 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11444 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11456 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11457 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11458 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11459 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11465 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11491 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11505 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11512 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11528 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11596 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11638 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11647 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11656 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11665 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11675 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11691 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11699 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11705 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11721 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11726 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11738 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11739 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11741 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11744 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11750 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11763 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11764 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11766 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11773 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11791 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11802 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11807 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11821 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11837 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11844 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11852 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11853 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11902 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11904 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11951 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11969 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11977 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11998 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11999 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 12012 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12028 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12062 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12076 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12083 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12084 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12096 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12101 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12262 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12272 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12290 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12299 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12320 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12326 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12347 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12353 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12363 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12378 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12410 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12415 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12454 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12484 | 4 | — | 0150-a-line-of-the.js |
| layers | 12488 | 17 | — | 0150-a-line-of-the.js |
| panel | 12507 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12552 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12627 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12635 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12652 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12703 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12733 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12760 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12765 | 14 | — | 0160-examples.js |
| runStarter | 12779 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12789 | 1 | — | 0160-examples.js |
| useExample | 12931 | 4 | — | 0160-examples.js |
| openExamples | 12935 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12971 | 8 | — | 0170-catalogs.js |
| readCatalog | 12979 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13033 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13041 | 7 | — | 0170-catalogs.js |
| catName | 13089 | 1 | — | 0170-catalogs.js |
| openCatalog | 13251 | 68 | — | 0170-catalogs.js |
| localName | 13324 | 8 | — | 0170-catalogs.js |
| catalogRow | 13332 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13372 | 6 | — | 0170-catalogs.js |
| argSep | 13380 | 1 | — | 0170-catalogs.js |
| syntaxText | 13381 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13392 | 4 | — | 0170-catalogs.js |
| useItem | 13396 | 5 | — | 0170-catalogs.js |
| unitText | 13439 | 5 | — | 0170-catalogs.js |
| loadSugData | 13444 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13451 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13479 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13495 | 15 | — | 0170-catalogs.js |
| unitsIn | 13512 | 14 | — | 0170-catalogs.js |
| unitNote | 13526 | 1 | — | 0170-catalogs.js |
| conversionChips | 13556 | 13 | — | 0170-catalogs.js |
| nameChips | 13571 | 40 | — | 0170-catalogs.js |
| unitCategory | 13612 | 4 | — | 0170-catalogs.js |
| showSuggest | 13616 | 11 | — | 0170-catalogs.js |
| applySuggest | 13628 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13655 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13697 | 62 | — | 0170-catalogs.js |
| argContext | 13765 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13783 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13820 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13852 | 1 | — | 0180-plot.js |
| topParts | 13854 | 12 | — | 0180-plot.js |
| topEquals | 13867 | 9 | — | 0180-plot.js |
| polarText | 13877 | 1 | — | 0180-plot.js |
| lineItems | 13879 | 28 | — | 0180-plot.js |
| equal2dKey | 13911 | 1 | — | 0180-plot.js |
| equal2dFor | 13912 | 9 | — | 0180-plot.js |
| plotItems | 13921 | 7 | — | 0180-plot.js |
| itemDefines | 13931 | 1 | — | 0180-plot.js |
| boxKind | 13946 | 1 | — | 0180-plot.js |
| tRange | 13948 | 1 | — | 0180-plot.js |
| sampleCurve | 13950 | 28 | — | 0180-plot.js |
| marchCells | 13980 | 48 | — | 0180-plot.js |
| gridAxis | 14028 | 1 | — | 0180-plot.js |
| computeImplicit | 14030 | 50 | — | 0180-plot.js |
| implicitWindow | 14081 | 8 | — | 0180-plot.js |
| shownExpr | 14092 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14104 | 1 | — | 0190-sliders.js |
| fkLetters | 14107 | 4 | — | 0190-sliders.js |
| sliderLetters | 14111 | 10 | — | 0190-sliders.js |
| withSliders | 14122 | 4 | — | 0190-sliders.js |
| sliderOf | 14129 | 9 | — | 0190-sliders.js |
| sliderSet | 14138 | 5 | — | 0190-sliders.js |
| sliderValues | 14143 | 5 | — | 0190-sliders.js |
| sliderShown | 14148 | 1 | — | 0190-sliders.js |
| sliderBox | 14151 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14279 | 22 | — | 0190-sliders.js |
| sliderGif | 14303 | 39 | — | 0190-sliders.js |
| frameWithBand | 14343 | 12 | — | 0190-sliders.js |
| closedCurve | 14357 | 6 | — | 0190-sliders.js |
| selfCrossings | 14369 | 35 | — | 0190-sliders.js |
| crossesItself | 14404 | 40 | — | 0190-sliders.js |
| polarCover | 14453 | 42 | — | 0190-sliders.js |
| overlapShare | 14495 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14535 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14566 | 1 | — | 0190-sliders.js |
| curveValue | 14567 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14588 | 23 | — | 0190-sliders.js |
| computeCurves | 14611 | 12 | — | 0190-sliders.js |
| curvesBox | 14624 | 8 | — | 0190-sliders.js |
| drawCurves | 14632 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14652 | 10 | — | 0190-sliders.js |
| openPlot | 14662 | 213 | — | 0190-sliders.js |
| openPlotWith | 14883 | 30 | — | 0190-sliders.js |
| askEngine | 14918 | 4 | — | 0190-sliders.js |
| askNumber | 14927 | 4 | — | 0190-sliders.js |
| askText | 14933 | 1 | — | 0190-sliders.js |
| withoutC | 14937 | 8 | — | 0190-sliders.js |
| applyPending | 14946 | 45 | — | 0190-sliders.js |
| compute | 14991 | 98 | — | 0190-sliders.js |
| autoView | 15089 | 50 | — | 0190-sliders.js |
| ctlRoom | 15140 | 4 | — | 0190-sliders.js |
| withoutRoom | 15145 | 5 | — | 0190-sliders.js |
| gifRoom | 15151 | 5 | — | 0190-sliders.js |
| niceStep | 15156 | 6 | — | 0190-sliders.js |
| fmt | 15163 | 7 | — | 0190-sliders.js |
| gridValues | 15172 | 8 | — | 0190-sliders.js |
| viewOk | 15181 | 4 | — | 0190-sliders.js |
| draw | 15185 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15296 | 27 | — | 0190-sliders.js |
| shortValue | 15325 | 10 | — | 0190-sliders.js |
| zoom | 15335 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15366 | 134 | — | 0190-sliders.js |
| showPoint | 15500 | 22 | — | 0190-sliders.js |
| setItems | 15523 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15555 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15603 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15604 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15609 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15625 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15629 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15630 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15645 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15674 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15684 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15709 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15770 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15775 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15776 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15778 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15782 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15793 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15804 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15814 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15840 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15858 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15882 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15894 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15903 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15906 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15908 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15916 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15936 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15959 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15967 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15969 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15983 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16009 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16011 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16017 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16032 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16040 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16042 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16062 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16085 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16091 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16098 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16120 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16151 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16157 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16167 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16199 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16219 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16221 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16231 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16249 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16257 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16264 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16281 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16293 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16306 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16308 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16313 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16319 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16320 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16322 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16323 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16330 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16340 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16348 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16400 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16405 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16413 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16428 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16460 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16529 | 65 | — | 0230-area.js |
| syncAreaBox | 16595 | 8 | — | 0230-area.js |
| setAreaOpen | 16605 | 11 | — | 0230-area.js |
| revToggled | 16618 | 11 | — | 0230-area.js |
| revFailed | 16637 | 6 | — | 0230-area.js |
| revLit | 16643 | 1 | — | 0230-area.js |
| revTo3d | 16644 | 25 | — | 0230-area.js |
| revHint | 16671 | 13 | — | 0230-area.js |
| revReady | 16686 | 7 | — | 0230-area.js |
| buildShapes | 16697 | 27 | — | 0230-area.js |
| buildShapes2d | 16724 | 1 | — | 0230-area.js |
| drawShape2d | 16727 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16739 | 23 | — | 0230-area.js |
| areaG | 16762 | 1 | — | 0230-area.js |
| areaTyped | 16766 | 1 | — | 0230-area.js |
| areaPairChanged | 16767 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16839 | 16 | — | 0230-area.js |
| findCrossings | 16859 | 44 | — | 0230-area.js |
| crossingsOver | 16906 | 12 | — | 0230-area.js |
| niceNumber | 16920 | 14 | — | 0230-area.js |
| short | 16934 | 1 | — | 0230-area.js |
| splitRoots | 16936 | 8 | — | 0230-area.js |
| computeArea | 16947 | 12 | — | 0230-area.js |
| areaNotDrawn | 16960 | 10 | — | 0230-area.js |
| areaKey | 16971 | 4 | — | 0230-area.js |
| showAreaMode | 16975 | 7 | — | 0230-area.js |
| setAreaMode | 16982 | 11 | — | 0230-area.js |
| revealArea | 16994 | 9 | — | 0230-area.js |
| computeAreaOnly | 17004 | 95 | — | 0230-area.js |
| seriesY | 17101 | 11 | — | 0230-area.js |
| drawArea | 17112 | 88 | — | 0230-area.js |
| fmtK | 17201 | 5 | — | 0230-area.js |
| revState | 17207 | 4 | — | 0230-area.js |
| revUndoable | 17211 | 12 | — | 0230-area.js |
| revRestore | 17223 | 7 | — | 0230-area.js |
| revOpen | 17231 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17250 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17251 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17253 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17258 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17270 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17273 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17286 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17301 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17350 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17357 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17364 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17375 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17398 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17419 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17433 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17443 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17447 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17502 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17504 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17650 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17677 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17768 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17914 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17946 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17959 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17975 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17976 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17978 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17990 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18003 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18010 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18014 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18025 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18231 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18248 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18414 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18432 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18435 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18459 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18479 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18486 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18511 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18524 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18590 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18703 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18738 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18751 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18781 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18803 | 1 | — | 0260-volume.js |
| shapeTo3d | 18805 | 7 | — | 0260-volume.js |
| buildVolume3d | 18812 | 146 | — | 0260-volume.js |
| volumeAuto | 18960 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18972 | 7 | — | 0260-volume.js |
| drawSphere | 18981 | 26 | — | 0260-volume.js |
| clearVolume | 19008 | 8 | — | 0260-volume.js |
| setVolumeShade | 19018 | 15 | — | 0260-volume.js |
| solidNow | 19041 | 7 | — | 0260-volume.js |
| showSolidValues | 19048 | 17 | — | 0260-volume.js |
| solidRefresh | 19066 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19071 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19078 | 30 | — | 0260-volume.js |
| volumeSetup | 19109 | 10 | — | 0260-volume.js |
| realRegion | 19129 | 10 | — | 0260-volume.js |
| findRealRegion | 19139 | 58 | — | 0260-volume.js |
| signChanges | 19198 | 9 | — | 0260-volume.js |
| polar | 19207 | 1 | — | 0260-volume.js |
| regionExpr | 19210 | 6 | — | 0260-volume.js |
| regionNumeric | 19218 | 10 | — | 0260-volume.js |
| regionDigits | 19229 | 1 | — | 0260-volume.js |
| regionExact | 19235 | 1 | — | 0260-volume.js |
| regionIntegral | 19238 | 8 | — | 0260-volume.js |
| aboutValue | 19247 | 1 | — | 0260-volume.js |
| computeVolume | 19250 | 32 | — | 0260-volume.js |
| encOffer | 19285 | 9 | — | 0260-volume.js |
| computeSurface | 19296 | 71 | — | 0260-volume.js |
| encD | 19390 | 1 | — | 0260-volume.js |
| encGrid | 19392 | 5 | — | 0260-volume.js |
| encParts | 19398 | 22 | — | 0260-volume.js |
| encEdge | 19422 | 14 | — | 0260-volume.js |
| nearSimples | 19437 | 12 | — | 0260-volume.js |
| nearSimple | 19449 | 1 | — | 0260-volume.js |
| shiftSq | 19451 | 1 | — | 0260-volume.js |
| encValues | 19453 | 1 | — | 0260-volume.js |
| encRound | 19455 | 39 | — | 0260-volume.js |
| encRect | 19496 | 33 | — | 0260-volume.js |
| encSum | 19531 | 28 | — | 0260-volume.js |
| encNumeric | 19561 | 6 | — | 0260-volume.js |
| encText | 19568 | 12 | — | 0260-volume.js |
| encExpr | 19582 | 13 | — | 0260-volume.js |
| encIntegral | 19597 | 20 | — | 0260-volume.js |
| encRegion | 19620 | 34 | — | 0260-volume.js |
| computeEnclosed | 19655 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19745 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19746 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19759 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19771 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19792 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19794 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19894 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19967 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19984 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19984 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19986 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19994 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20009 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20017 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20023 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20058 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20068 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20080 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20164 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20170 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20179 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20258 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20260 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20269 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20294 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20325 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20391 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20411 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20424 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20435 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20436 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20442 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20500 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20501 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20501 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20502 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20503 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20504 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20505 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20542 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20556 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20557 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20563 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20587 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20596 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20631 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20638 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20641 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20648 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20666 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20673 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20701 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20708 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20713 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20714 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20904 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20917 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20967 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20975 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20991 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21025 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21043 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21044 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21051 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21057 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21069 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21074 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21089 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21108 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21129 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21179 | 10 | — | 0290-3d-plot-1.js |
| labText | 21190 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21193 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21194 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21205 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21220 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21225 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21244 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21259 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21288 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21290 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21292 | 1 | — | 0290-3d-plot-1.js |
| digits | 21294 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21304 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21308 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21315 | 29 | — | 0290-3d-plot-1.js |
| digText | 21345 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21354 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21356 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21358 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21362 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21374 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21454 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21463 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21479 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21486 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21659 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21686 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21715 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21736 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21748 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21761 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21774 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21832 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21835 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21864 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21942 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21973 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22014 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22059 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22066 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22072 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22081 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22086 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22092 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22093 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22094 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22098 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22099 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22100 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22108 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22160 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22184 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22241 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22271 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22304 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22328 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22335 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22394 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22401 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22612 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22631 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22674 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22677 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22678 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22680 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22684 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22690 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22805 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22854 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22874 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23009 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23022 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23079 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23200 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23365 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23408 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23609 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23630 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23632 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23643 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23662 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23693 | 1 | — | 0310-3d-plot-3.js |
| pp | 23695 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23698 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23705 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23715 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23722 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23760 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23800 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23808 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23815 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23845 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23847 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23854 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23871 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23885 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23960 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24075 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24145 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24174 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24227 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24252 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24311 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24323 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24575 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24579 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25366 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25379 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25400 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25431 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25651 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25652 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25654 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25663 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25664 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25666 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25669 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25670 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25676 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25687 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25688 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25701 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25734 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25748 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25768 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25791 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25815 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25835 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25852 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25857 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25863 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25877 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25878 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25895 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25921 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25932 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25956 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25969 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25996 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26539 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26545 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26549 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26550 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26551 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26557 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26576 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26634 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26638 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26644 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26652 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26665 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26870 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26927 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26930 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26933 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26934 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26935 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26961 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26968 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26980 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26989 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27009 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27032 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27038 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27042 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27061 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27099 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27143 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27177 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27179 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27180 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27186 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27188 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27200 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27213 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27225 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27236 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27255 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27268 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27290 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27297 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27309 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27314 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27359 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27387 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27402 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27450 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27698 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27723 | 14 | — | 0380-user-definitions.js |
| noteNames | 27738 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27757 | 8 | — | 0380-user-definitions.js |
| noArgument | 27766 | 1 | — | 0380-user-definitions.js |
| savedForm | 27768 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27773 | 30 | — | 0380-user-definitions.js |
| renameDef | 27807 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27818 | 5 | — | 0380-user-definitions.js |
| defsNow | 27824 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27830 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27846 | 1 | — | 0380-user-definitions.js |
| openDefs | 27847 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28002 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28010 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28029 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28057 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28067 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28068 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28077 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28088 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28098 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28142 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28163 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28175 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28188 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28201 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28202 | 28 | — | 0400-history-search-selection.js |
| selKey | 28235 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28236 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28260 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28285 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28293 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28322 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28330 | 12 | — | 0400-history-search-selection.js |
| selMore | 28342 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28415 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28420 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28432 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28433 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28449 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28458 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28488 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28502 | 7 | — | 0410-memory-keys.js |
| showMemory | 28509 | 10 | — | 0410-memory-keys.js |
| memOp | 28525 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28544 | 1 | — | 0410-memory-keys.js |
| memRecall | 28553 | 3 | — | 0410-memory-keys.js |
| memAdd | 28558 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28628 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28642 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28659 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28664 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28681 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28691 | 5 | — | 0420-what-is-new.js |
| CARDS | 28698 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28706 | 5 | — | 0420-what-is-new.js |
| closeNews | 28713 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28714 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28758 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28781 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28782 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28785 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28796 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28798 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 28826 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28832 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28840 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28845 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28854 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28904 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28906 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28922 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28932 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28942 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28950 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28952 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28973 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28995 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29013 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29022 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29039 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29042 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29048 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29057 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29067 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29078 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29103 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29107 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29114 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29135 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29136 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29150 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29156 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29162 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29177 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29281 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29288 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29316 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29322 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29331 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29338 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29345 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29347 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29353 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29358 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29363 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29364 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29365 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29374 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29379 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29390 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29397 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29421 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29424 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29441 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29472 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29482 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29487 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29490 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29493 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29497 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29508 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29527 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29749 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29766 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29768 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29776 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29780 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29787 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29796 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29803 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29810 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 29833 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29834 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29838 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29850 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29864 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29926 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29959 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30046 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30059 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30096 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30098 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30100 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30103 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30110 | 1 | — | 0440-everyday-calculations.js |
| grown | 30113 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30115 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30194 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30196 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30235 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30242 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30244 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30245 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30247 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30247 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30249 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30251 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30254 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30258 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30258 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30260 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30261 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30262 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30264 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30266 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30279 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30283 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30284 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30288 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30347 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30357 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30367 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30465 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30539 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30588 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30665 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30709 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30719 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30779 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30786 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30788 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30808 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30809 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30810 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30812 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30815 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30816 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30862 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30877 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30881 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30887 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30893 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30940 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30956 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30958 | 5 | — | 0460-statistics-1.js |
| statNum | 30964 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30979 | 5 | — | 0460-statistics-1.js |
| statVal | 30988 | 4 | — | 0460-statistics-1.js |
| statPlain | 31000 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31011 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31023 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31035 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31048 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31055 | 4 | — | 0460-statistics-1.js |
| statMedian | 31065 | 1 | — | 0460-statistics-1.js |
| statSum | 31069 | 5 | — | 0460-statistics-1.js |
| statOne | 31075 | 17 | — | 0460-statistics-1.js |
| allSame | 31095 | 1 | — | 0460-statistics-1.js |
| statLine | 31098 | 17 | — | 0460-statistics-1.js |
| statR2 | 31117 | 10 | — | 0460-statistics-1.js |
| statModels | 31128 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31248 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31262 | 1 | — | 0460-statistics-1.js |
| notePut | 31263 | 1 | — | 0460-statistics-1.js |
| noteSum | 31264 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31265 | 21 | — | 0460-statistics-1.js |
| slipKey | 31314 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31316 | 155 | — | 0460-statistics-1.js |
| importDecode | 31486 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31504 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31525 | 7 | — | 0460-statistics-1.js |
| importParse | 31533 | 33 | — | 0460-statistics-1.js |
| importFailText | 31566 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31579 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31594 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31670 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31694 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31700 | 2 | — | 0460-statistics-1.js |
| noteWord | 31704 | 1 | — | 0460-statistics-1.js |
| noteUses | 31706 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31720 | 684 | statImport | 0460-statistics-1.js |
| statLgamma | 32409 | 9 | — | 0470-statistics-2.js |
| DISTS | 32419 | 7 | — | 0470-statistics-2.js |
| distCheck | 32428 | 7 | — | 0470-statistics-2.js |
| distPdf | 32436 | 14 | — | 0470-statistics-2.js |
| distMoments | 32471 | 7 | — | 0470-statistics-2.js |
| distRange | 32478 | 8 | — | 0470-statistics-2.js |
| distExpr | 32492 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32509 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32552 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32580 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32596 | 8 | — | 0470-statistics-2.js |
| tickNum | 32604 | 1 | — | 0470-statistics-2.js |
| binStep | 32608 | 10 | — | 0470-statistics-2.js |
| statPoly | 32619 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32640 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32642 | 1 | — | 0470-statistics-2.js |
| statsNow | 32648 | 1 | — | 0470-statistics-2.js |
| statsWith | 32655 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32667 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32690 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32704 | 747 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33455 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33461 | 5 | — | 0470-statistics-2.js |
| unitKind | 33476 | 1 | — | 0470-statistics-2.js |
| convUnits | 33479 | 1 | — | 0470-statistics-2.js |
| unitShort | 33481 | 1 | — | 0470-statistics-2.js |
| unitName | 33483 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33485 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33486 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33488 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33490 | 4 | — | 0470-statistics-2.js |
| plainText | 33500 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33502 | 6 | — | 0470-statistics-2.js |
| currencySign | 33509 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33516 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33518 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33521 | 1 | — | 0470-statistics-2.js |
| unitParts | 33523 | 12 | — | 0470-statistics-2.js |
| unitWords | 33536 | 1 | — | 0470-statistics-2.js |
| unitFind | 33538 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33560 | 33 | — | 0470-statistics-2.js |
| openConverter | 33595 | 5 | — | 0470-statistics-2.js |
| convertPane | 33607 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33614 | 255 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34075 | 1 | — | 0480-tools-1.js |
| toolMatches | 34076 | 6 | — | 0480-tools-1.js |
| toolTexts | 34087 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34100 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34109 | 4 | — | 0480-tools-1.js |
| toolMoment | 34118 | 1 | — | 0480-tools-1.js |
| toolCopy | 34119 | 1 | — | 0480-tools-1.js |
| toolKeep | 34120 | 1 | — | 0480-tools-1.js |
| toolMemo | 34122 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34123 | 1 | — | 0480-tools-1.js |
| itApi | 34124 | 8 | — | 0480-tools-1.js |
| loadCAD | 34133 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34139 | 4 | — | 0480-tools-1.js |
| cadApi | 34143 | 12 | — | 0480-tools-1.js |
| openCAD | 34155 | 4 | — | 0480-tools-1.js |
| pickCad | 34161 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34186 | 8 | — | 0480-tools-1.js |
| cadArrived | 34194 | 26 | — | 0480-tools-1.js |
| loadAR | 34221 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34224 | 4 | — | 0480-tools-1.js |
| arApi | 34230 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34237 | 3 | — | 0480-tools-1.js |
| loadTech | 34243 | 4 | — | 0480-tools-1.js |
| jsonOf | 34247 | 1 | — | 0480-tools-1.js |
| techApi | 34248 | 23 | — | 0480-tools-1.js |
| openTech | 34271 | 3 | — | 0480-tools-1.js |
| openToolLine | 34275 | 1 | — | 0480-tools-1.js |
| itKindOf | 34280 | 17 | — | 0480-tools-1.js |
| itWork | 34297 | 4 | — | 0480-tools-1.js |
| itPreview | 34302 | 8 | — | 0480-tools-1.js |
| itCommit | 34311 | 13 | — | 0480-tools-1.js |
| updateItBand | 34327 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34343 | 3 | — | 0480-tools-1.js |
| useTool | 34346 | 11 | — | 0480-tools-1.js |
| toolRow | 34357 | 5 | — | 0480-tools-1.js |
| openTools | 34362 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34428 | 2 | — | 0480-tools-1.js |
| PV | 34431 | 23 | — | 0480-tools-1.js |
| PHYS | 34456 | 146 | — | 0480-tools-1.js |
| sigDigits | 34603 | 8 | — | 0480-tools-1.js |
| sigRound | 34615 | 16 | — | 0480-tools-1.js |
| unitShow | 34632 | 1 | — | 0480-tools-1.js |
| supNum | 34633 | 1 | — | 0480-tools-1.js |
| unitDim | 34636 | 8 | — | 0480-tools-1.js |
| closedExpr | 34647 | 1 | — | 0480-tools-1.js |
| physValue | 34648 | 16 | — | 0480-tools-1.js |
| physParse | 34665 | 6 | — | 0480-tools-1.js |
| physAsk | 34684 | 1 | — | 0480-tools-1.js |
| physGate | 34686 | 21 | — | 0480-tools-1.js |
| physSolve | 34707 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34759 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34956 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34957 | 1 | — | 0480-tools-1.js |
| prRng | 34960 | 5 | — | 0480-tools-1.js |
| prGcd | 34965 | 1 | — | 0480-tools-1.js |
| prQ | 34966 | 1 | — | 0480-tools-1.js |
| prQtext | 34967 | 1 | — | 0480-tools-1.js |
| prPoly | 34970 | 9 | — | 0480-tools-1.js |
| prMake | 34980 | 75 | — | 0480-tools-1.js |
| prSteps | 35056 | 1 | — | 0480-tools-1.js |
| prAsk | 35057 | 6 | — | 0480-tools-1.js |
| prAnswer | 35064 | 8 | — | 0480-tools-1.js |
| prParts | 35073 | 7 | — | 0480-tools-1.js |
| prJudge | 35081 | 23 | — | 0480-tools-1.js |
| prHint | 35105 | 11 | — | 0480-tools-1.js |
| prRedo | 35116 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35117 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35118 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35122 | 2 | — | 0480-tools-1.js |
| prIsIT | 35124 | 1 | — | 0480-tools-1.js |
| prSub | 35125 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35126 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35127 | 76 | — | 0480-tools-1.js |
| prAskIT | 35203 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35229 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35241 | 18 | — | 0480-tools-1.js |
| prHintIT | 35260 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35288 | 32 | — | 0480-tools-1.js |
| itGoName | 35436 | 6 | — | 0490-tools-2.js |
| itGo | 35442 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35447 | 23 | — | 0490-tools-2.js |
| openITIndex | 35470 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35484 | 13 | — | 0490-tools-2.js |
| prPrint | 35497 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35507 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35617 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35701 | 1 | — | 0490-tools-2.js |
| cardOf | 35710 | 1 | — | 0490-tools-2.js |
| levelName | 35711 | 1 | — | 0490-tools-2.js |
| openLearn | 35712 | 30 | — | 0490-tools-2.js |
| cardGraph | 35743 | 37 | — | 0490-tools-2.js |
| cardExample | 35784 | 18 | — | 0490-tools-2.js |
| cardSection | 35802 | 1 | — | 0490-tools-2.js |
| symLearned | 35819 | 1 | — | 0490-tools-2.js |
| symDictInto | 35820 | 25 | — | 0490-tools-2.js |
| symExample | 35849 | 7 | — | 0490-tools-2.js |
| symSlider | 35857 | 28 | — | 0490-tools-2.js |
| openSymCard | 35886 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35913 | 33 | — | 0490-tools-2.js |
| openCard | 35947 | 34 | — | 0490-tools-2.js |
| autoArgs | 35982 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35983 | 27 | — | 0490-tools-2.js |
| keyWhere | 36014 | 8 | — | 0490-tools-2.js |
| howShown | 36022 | 1 | — | 0490-tools-2.js |
| howGo | 36023 | 1 | — | 0490-tools-2.js |
| howRow | 36024 | 9 | — | 0490-tools-2.js |
| cardForLine | 36034 | 24 | — | 0490-tools-2.js |
| cardKeys | 36059 | 1 | — | 0490-tools-2.js |
| cardHow | 36064 | 7 | — | 0490-tools-2.js |
| lsE | 36072 | 1 | — | 0490-tools-2.js |
| lsS | 36073 | 1 | — | 0490-tools-2.js |
| ownText | 36075 | 1 | — | 0490-tools-2.js |
| lessonFill | 36086 | 10 | — | 0490-tools-2.js |
| prHow | 36098 | 1 | — | 0490-tools-2.js |
| unitSheet | 36101 | 10 | — | 0490-tools-2.js |
| newestLine | 36114 | 1 | — | 0490-tools-2.js |
| openToolId | 36115 | 1 | — | 0490-tools-2.js |
| open3dTry | 36116 | 7 | — | 0490-tools-2.js |
| needLine | 36123 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36124 | 36 | — | 0490-tools-2.js |
| openAppCard | 36160 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36179 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36184 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36192 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36204 | 8 | — | 0500-lists.js |
| openLists | 36212 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36236 | 2 | — | 0510-result-actions.js |
| copyActs | 36238 | 1 | — | 0510-result-actions.js |
| valueSheet | 36239 | 6 | — | 0510-result-actions.js |
| resultSheet | 36253 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36266 | 7 | — | 0510-result-actions.js |
| keepResult | 36281 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36291 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36467 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36675 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36717 | 1 | — | 0520-settings.js |
| updateChips | 36718 | 12 | — | 0520-settings.js |
| fitBar | 36738 | 6 | — | 0520-settings.js |
| fitEntry | 36763 | 27 | — | 0520-settings.js |
| fieldInSight | 36792 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36802 | 10 | — | 0520-settings.js |
| precisionOther | 36813 | 6 | — | 0520-settings.js |
| cycle | 36819 | 7 | — | 0520-settings.js |
| quickNow | 36830 | 1 | — | 0520-settings.js |
| quickSheet | 36831 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36853 | 6 | — | 0520-settings.js |
| saveSettings | 36864 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36882 | 5 | — | 0530-about.js |
| shareApp | 36888 | 6 | — | 0530-about.js |
| sendFeedback | 36896 | 9 | — | 0530-about.js |
| openAbout | 36905 | 51 | — | 0530-about.js |
| loadLicenses | 36957 | 10 | — | 0530-about.js |
| openLicenses | 36967 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36996 | 1 | — | 0540-pro.js |
| proPrompt | 37002 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37039 | 5 | — | 0540-pro.js |
| openTerms | 37047 | 1 | — | 0540-pro.js |
| cautionLine | 37053 | 4 | — | 0540-pro.js |
| joinSentences | 37058 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37063 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37075 | 1 | — | 0540-pro.js |
| PRO_LINE | 37077 | 24 | — | 0540-pro.js |
| PRO_INFO | 37102 | 32 | — | 0540-pro.js |
| proFeatures | 37138 | 7 | — | 0540-pro.js |
| proIco | 37168 | 6 | — | 0540-pro.js |
| freeFeatures | 37175 | 6 | — | 0540-pro.js |
| openPro | 37181 | 7 | — | 0540-pro.js |
| proStrip | 37192 | 18 | — | 0540-pro.js |
| fillPro | 37210 | 78 | — | 0540-pro.js |
| buyPro | 37288 | 4 | — | 0540-pro.js |
| restorePro | 37292 | 5 | — | 0540-pro.js |
| proChanged | 37298 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37314 | 30 | — | 0550-export.js |
| plainNumber | 37349 | 4 | — | 0550-export.js |
| clearHistImport | 37361 | 4 | histImport | 0550-export.js |
| importHistory | 37365 | 6 | histImport | 0550-export.js |
| csvContext | 37386 | 6 | — | 0550-export.js |
| readContext | 37392 | 13 | — | 0550-export.js |
| mapSnapshot | 37405 | 1 | — | 0550-export.js |
| fitFormOk | 37410 | 1 | — | 0550-export.js |
| histArith | 37411 | 1 | — | 0550-export.js |
| histValueOk | 37412 | 1 | — | 0550-export.js |
| saysExact | 37415 | 1 | — | 0550-export.js |
| keptValueOk | 37416 | 1 | — | 0550-export.js |
| histDec | 37424 | 1 | — | 0550-export.js |
| histKindCell | 37432 | 1 | — | 0550-export.js |
| histValueCell | 37440 | 1 | — | 0550-export.js |
| histSolFits | 37443 | 9 | — | 0550-export.js |
| histValueFits | 37455 | 21 | — | 0550-export.js |
| histToolFromFile | 37480 | 15 | — | 0550-export.js |
| exprForm | 37499 | 1 | — | 0550-export.js |
| histKeyExpr | 37500 | 1 | — | 0550-export.js |
| histFromComma | 37502 | 7 | — | 0550-export.js |
| histFromFile | 37513 | 6 | — | 0550-export.js |
| histExprFromFile | 37522 | 4 | — | 0550-export.js |
| histMinute | 37528 | 1 | — | 0550-export.js |
| histFileSame | 37541 | 23 | — | 0550-export.js |
| histAnswerKey | 37567 | 6 | — | 0550-export.js |
| histSameLine | 37576 | 2 | — | 0550-export.js |
| renumberRead | 37582 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37597 | 6 | — | 0550-export.js |
| parseHistoryFile | 37604 | 94 | — | 0550-export.js |
| histCsvKey | 37723 | 1 | — | 0550-export.js |
| readHistoryFile | 37732 | 85 | histPinned | 0550-export.js |
| historyFileText | 37821 | 1 | — | 0550-export.js |
| exportHistory | 37824 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37848 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37853 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37861 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37871 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37877 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37886 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37904 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37934 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37957 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 37969 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 37980 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38018 | 7 | — | 0570-back-pause.js |
| resetKeys | 38029 | 5 | — | 0570-back-pause.js |
| resetSheet | 38034 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38059 | 12 | — | 0570-back-pause.js |
| undoReady | 38073 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38077 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38079 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38082 | 7 | — | 0570-back-pause.js |
| resetAll | 38089 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38119 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38128 | 23 | — | 0570-back-pause.js |
| defsOf | 38151 | 1 | — | 0570-back-pause.js |
| namesGone | 38153 | 10 | — | 0570-back-pause.js |
| putBackLater | 38166 | 7 | — | 0570-back-pause.js |
| lostSheet | 38175 | 10 | — | 0570-back-pause.js |
| resetUndo | 38185 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38246 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38255 | 4 | — | 0570-back-pause.js |
| plainObj | 38259 | 1 | — | 0570-back-pause.js |
| keptInner | 38261 | 1 | — | 0570-back-pause.js |
| nameOk | 38263 | 1 | — | 0570-back-pause.js |
| textOk | 38264 | 1 | — | 0570-back-pause.js |
| defVarOk | 38265 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38266 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38269 | 2 | — | 0570-back-pause.js |
| backupValue | 38272 | 57 | — | 0570-back-pause.js |
| backupCheck | 38332 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38381 | 4 | — | 0570-back-pause.js |
| utf8Size | 38406 | 10 | — | 0570-back-pause.js |
| megabytes | 38416 | 1 | — | 0570-back-pause.js |
| groupedInt | 38417 | 1 | — | 0570-back-pause.js |
| backupOver | 38419 | 35 | — | 0570-back-pause.js |
| backupData | 38455 | 24 | — | 0570-back-pause.js |
| backupExport | 38479 | 31 | — | 0570-back-pause.js |
| backupSaved | 38511 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38525 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38543 | 13 | — | 0570-back-pause.js |
| backupArrived | 38557 | 7 | — | 0570-back-pause.js |
| backupSheet | 38565 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38595 | 1 | — | 0570-back-pause.js |
| defineEach | 38597 | 13 | — | 0570-back-pause.js |
| backupApply | 38610 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38661 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38662 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38695 | 3 | — | 0580-boot.js |
| activeSkin | 38698 | 1 | — | 0580-boot.js |
| skinFace | 38700 | 6 | — | 0580-boot.js |
| openSettingAt | 38707 | 8 | — | 0580-boot.js |
| openThemes | 38716 | 5 | — | 0580-boot.js |
| closeSkinTip | 38726 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38727 | 21 | skinTip | 0580-boot.js |
| tellBars | 38751 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38761 | 7 | — | 0580-boot.js |
| addKeyHint | 38769 | 4 | — | 0580-boot.js |
| syncKeyHints | 38773 | 6 | — | 0580-boot.js |
| fitKeyHints | 38781 | 13 | — | 0580-boot.js |
| applyTheme | 38795 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38826 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38851 | 19 | — | 0580-boot.js |
| chooseLanguage | 38873 | 5 | — | 0580-boot.js |
| langAutoLabel | 38879 | 5 | — | 0580-boot.js |
| langAutoNote | 38884 | 1 | — | 0580-boot.js |
| setLanguage | 38885 | 25 | — | 0580-boot.js |
| boot | 38934 | 29 | — | 0580-boot.js |
| startupMark | 38968 | 8 | — | 0580-boot.js |
| startEngine | 38976 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
