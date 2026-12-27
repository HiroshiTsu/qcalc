# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,033、ページの関数の一番上の関数 1,785、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24581 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32698 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31714 | 684 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26001 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5711 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33608 | 255 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24325 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27455 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29521 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14664 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36461 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18027 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26670 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23410 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9669 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20716 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34753 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22403 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21488 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18250 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23202 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12103 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31310 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27852 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18814 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34450 | 146 | tools | 0480-tools-1.js |
| revShells | 17506 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17770 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5021 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15368 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12272 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1862 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2857 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1684 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11411 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1869 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2362 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28033 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8785 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2824 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28146 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31586 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1866 | 57 | 2 | keepLine, releaseKept |
| histSel | 1844 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1871 | 8 | 2 | liveCell, liveCellOff |
| page | 2153 | 8 | 2 | setPage, settingsChanged |
| sugData | 13414 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1846 | 5 | 2 | memAdd, memOp |
| backupTip | 38654 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1844 | 4 | 2 | closeNews, showNews |
| fromBand | 1872 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5640 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5640 | 3 | 2 | commit, commitWork |
| skinTip | 38719 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1844 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1871 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1942 | 2 | 2 | autoFold, foldKeys |
| refitT | 849 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 933 | 1 | 2 | openSettings, saveSettings |
| livePending | 1870 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3577 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5640 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12761 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13414 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37352 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 37962 | 1 | 2 | fileSaved, saveText |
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
| digitsSeen | 28943 | 4 | 1 | digitsMark |
| histReveal | 1875 | 3 | 1 | revealHistLine |
| pinch | 2002 | 3 | 1 | bindPinch |
| engineName | 36866 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1870 | 2 | 1 | showPreview |
| progEl | 2534 | 2 | 1 | progBand |
| rpnEl | 2734 | 2 | 1 | rpnPaint |
| previewTimer | 3577 | 2 | 1 | exprChanged |
| busyTimer | 5640 | 2 | 1 | commitWork |
| flashTimer | 6004 | 2 | 1 | flashRecorded |
| iRad | 15774 | 2 | 1 | computeCurveSolid |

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
| fitLines | 4427 | 34 | — | 0090-elements-2.js |
| isMathWord | 4464 | 1 | — | 0090-elements-2.js |
| mathResult | 4467 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4678 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4679 | 6 | — | 0090-elements-2.js |
| argName | 4765 | 8 | — | 0090-elements-2.js |
| argNames | 4773 | 1 | — | 0090-elements-2.js |
| kindText | 4774 | 7 | — | 0090-elements-2.js |
| localMessage | 4783 | 16 | — | 0090-elements-2.js |
| sayable | 4807 | 1 | — | 0090-elements-2.js |
| POLE | 4808 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4809 | 1 | — | 0090-elements-2.js |
| typedCall | 4811 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4815 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4826 | 1 | — | 0100-giac-1.js |
| casKind | 4830 | 4 | — | 0100-giac-1.js |
| lateReply | 4834 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4836 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4849 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4850 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4860 | 7 | — | 0100-giac-1.js |
| casHint | 4868 | 13 | — | 0100-giac-1.js |
| casLoad | 4884 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4888 | 9 | — | 0100-giac-1.js |
| casFailText | 4899 | 1 | — | 0100-giac-1.js |
| casPlain | 4906 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4907 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4912 | 6 | — | 0100-giac-1.js |
| casChecks | 4921 | 1 | — | 0100-giac-1.js |
| casSame | 4922 | 1 | — | 0100-giac-1.js |
| casClose | 4922 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4923 | 1 | — | 0100-giac-1.js |
| casCheck | 4923 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4930 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4960 | 21 | — | 0100-giac-1.js |
| casAngled | 4986 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4992 | 16 | — | 0100-giac-1.js |
| casSigned | 5011 | 9 | — | 0100-giac-1.js |
| casTry | 5021 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5169 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5192 | 64 | — | 0100-giac-1.js |
| whyNone | 5257 | 6 | — | 0100-giac-1.js |
| topArgs | 5264 | 10 | — | 0100-giac-1.js |
| orderNote | 5276 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5279 | 1 | — | 0100-giac-1.js |
| engineForm | 5280 | 1 | — | 0100-giac-1.js |
| exactAgain | 5291 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5302 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5340 | 15 | — | 0100-giac-1.js |
| quantityName | 5355 | 1 | — | 0100-giac-1.js |
| dimText | 5357 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5369 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5379 | 11 | — | 0100-giac-1.js |
| targetOf | 5391 | 19 | — | 0100-giac-1.js |
| dimSum | 5411 | 1 | — | 0100-giac-1.js |
| powersOf | 5412 | 1 | — | 0100-giac-1.js |
| sourceOf | 5414 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5433 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5434 | 1 | — | 0100-giac-1.js |
| otherKind | 5435 | 1 | — | 0100-giac-1.js |
| nearKind | 5438 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5490 | 25 | — | 0100-giac-1.js |
| showPreview | 5523 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5535 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5536 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5537 | 39 | — | 0100-giac-1.js |
| inchHint | 5579 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5593 | 1 | — | 0100-giac-1.js |
| symbolNote | 5596 | 21 | — | 0100-giac-1.js |
| inNote | 5618 | 4 | — | 0100-giac-1.js |
| inchNote | 5622 | 10 | — | 0100-giac-1.js |
| cutMessage | 5633 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5655 | 1 | — | 0100-giac-1.js |
| fieldStep | 5656 | 1 | — | 0100-giac-1.js |
| later | 5657 | 1 | — | 0100-giac-1.js |
| waits | 5658 | 1 | — | 0100-giac-1.js |
| commit | 5679 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5698 | 7 | — | 0100-giac-1.js |
| exactCame | 5708 | 3 | — | 0100-giac-1.js |
| commitWork | 5711 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5996 | 1 | — | 0100-giac-1.js |
| keptStale | 5997 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6001 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6005 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6015 | 12 | — | 0100-giac-1.js |
| keepLine | 6027 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6068 | 20 | — | 0100-giac-1.js |
| releaseKept | 6090 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6122 | 1 | — | 0100-giac-1.js |
| keptCut | 6129 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6180 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6205 | 14 | defCount | 0100-giac-1.js |
| saveArgs | 6237 | 16 | — | 0100-giac-1.js |
| definitionMade | 6253 | 27 | — | 0100-giac-1.js |
| setInput | 6280 | 12 | — | 0100-giac-1.js |
| hasAns | 6298 | 1 | — | 0110-giac-2.js |
| ansResolved | 6299 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6320 | 7 | — | 0110-giac-2.js |
| announce | 6352 | 7 | — | 0110-giac-2.js |
| formBoxes | 6385 | 1 | — | 0110-giac-2.js |
| cfRow | 6387 | 1 | — | 0110-giac-2.js |
| cfCol | 6388 | 1 | — | 0110-giac-2.js |
| cfOp | 6389 | 1 | — | 0110-giac-2.js |
| cfBig | 6390 | 1 | — | 0110-giac-2.js |
| cfT | 6391 | 1 | — | 0110-giac-2.js |
| cfLbl | 6392 | 1 | — | 0110-giac-2.js |
| textWidth | 6492 | 1 | — | 0110-giac-2.js |
| cfTeX | 6494 | 1 | — | 0110-giac-2.js |
| renderTeX | 6495 | 4 | — | 0110-giac-2.js |
| scanBox | 6503 | 11 | — | 0110-giac-2.js |
| boxText | 6515 | 5 | — | 0110-giac-2.js |
| asUnknown | 6523 | 5 | — | 0110-giac-2.js |
| formUnknown | 6531 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6533 | 9 | — | 0110-giac-2.js |
| formVar | 6543 | 5 | — | 0110-giac-2.js |
| formValue | 6548 | 10 | — | 0110-giac-2.js |
| eqNames | 6559 | 4 | — | 0110-giac-2.js |
| countEq | 6563 | 1 | — | 0110-giac-2.js |
| formProblems | 6565 | 36 | — | 0110-giac-2.js |
| formMissing | 6602 | 9 | — | 0110-giac-2.js |
| openForm | 6612 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6735 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6797 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6821 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6871 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6875 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6910 | 7 | — | 0110-giac-2.js |
| showCellPos | 6917 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6922 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6951 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6961 | 1 | — | 0110-giac-2.js |
| buildEquations | 6962 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6996 | 2 | — | 0110-giac-2.js |
| removeEquation | 6998 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7009 | 6 | — | 0110-giac-2.js |
| eqSide | 7016 | 5 | — | 0110-giac-2.js |
| solveExpr | 7021 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7035 | 4 | — | 0110-giac-2.js |
| closeForm | 7039 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7051 | 4 | — | 0110-giac-2.js |
| focusBox | 7058 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7067 | 11 | — | 0110-giac-2.js |
| formEnter | 7081 | 17 | — | 0110-giac-2.js |
| formChanged | 7098 | 68 | — | 0110-giac-2.js |
| revealResult | 7170 | 14 | — | 0110-giac-2.js |
| formInsert | 7185 | 17 | — | 0110-giac-2.js |
| formCalculate | 7202 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7235 | 8 | — | 0110-giac-2.js |
| formRestore | 7243 | 8 | — | 0110-giac-2.js |
| formRemember | 7252 | 19 | — | 0110-giac-2.js |
| keepDraft | 7274 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7279 | 5 | — | 0110-giac-2.js |
| formStep | 7285 | 14 | — | 0110-giac-2.js |
| formClear | 7299 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7310 | 23 | — | 0110-giac-2.js |
| matrixCells | 7334 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7344 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7357 | 8 | — | 0110-giac-2.js |
| tableIn | 7374 | 18 | — | 0110-giac-2.js |
| splitRow | 7392 | 1 | — | 0110-giac-2.js |
| pasteValue | 7408 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7416 | 10 | — | 0110-giac-2.js |
| pastedValues | 7427 | 7 | — | 0110-giac-2.js |
| pastedCells | 7435 | 8 | — | 0110-giac-2.js |
| pasteText | 7445 | 6 | — | 0110-giac-2.js |
| clipApi | 7454 | 1 | — | 0110-giac-2.js |
| clipShow | 7457 | 4 | — | 0110-giac-2.js |
| clipLook | 7461 | 8 | — | 0110-giac-2.js |
| clipPaste | 7469 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7482 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7551 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7560 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7589 | 27 | — | 0110-giac-2.js |
| parseBlock | 7617 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7631 | 21 | — | 0110-giac-2.js |
| formPaste | 7652 | 28 | — | 0110-giac-2.js |
| splitTop | 7682 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7693 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7736 | 9 | — | 0110-giac-2.js |
| hasX | 7751 | 1 | — | 0110-giac-2.js |
| r6 | 7752 | 1 | — | 0110-giac-2.js |
| eqVars | 7753 | 4 | — | 0110-giac-2.js |
| formGraphable | 7757 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7777 | 12 | — | 0110-giac-2.js |
| around | 7789 | 1 | — | 0110-giac-2.js |
| pairText | 7790 | 1 | — | 0110-giac-2.js |
| formGraph | 7791 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7875 | 11 | — | 0120-giac-3.js |
| plotSystem | 7887 | 15 | — | 0120-giac-3.js |
| matrixRows | 7913 | 15 | — | 0120-giac-3.js |
| graphRoute | 7928 | 39 | — | 0120-giac-3.js |
| graphOf | 7967 | 23 | — | 0120-giac-3.js |
| graphLabel | 7991 | 2 | — | 0120-giac-3.js |
| plottable | 7998 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8007 | 1 | — | 0120-giac-3.js |
| beforeClose | 8009 | 4 | — | 0120-giac-3.js |
| selectBox | 8015 | 17 | — | 0120-giac-3.js |
| firstPart | 8034 | 1 | — | 0120-giac-3.js |
| referenceParts | 8048 | 1 | — | 0120-giac-3.js |
| referenceText | 8049 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8050 | 1 | — | 0120-giac-3.js |
| lineRefs | 8052 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8053 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8080 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8102 | 1 | — | 0120-giac-3.js |
| asValue | 8105 | 1 | — | 0120-giac-3.js |
| refsPut | 8107 | 23 | — | 0120-giac-3.js |
| putAns | 8136 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8147 | 1 | — | 0120-giac-3.js |
| isOwnName | 8158 | 1 | — | 0120-giac-3.js |
| ansApart | 8159 | 1 | — | 0120-giac-3.js |
| ansFixed | 8160 | 12 | — | 0120-giac-3.js |
| ansNot | 8172 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8186 | 1 | — | 0120-giac-3.js |
| hasConstant | 8219 | 4 | — | 0120-giac-3.js |
| rowValue | 8224 | 9 | — | 0120-giac-3.js |
| insertText | 8237 | 1 | — | 0120-giac-3.js |
| wrapValue | 8238 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8241 | 7 | — | 0120-giac-3.js |
| roundHowText | 8249 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8255 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8261 | 1 | — | 0120-giac-3.js |
| sureZeros | 8266 | 5 | — | 0120-giac-3.js |
| farFrom | 8272 | 8 | — | 0120-giac-3.js |
| halfUlp | 8281 | 1 | — | 0120-giac-3.js |
| keptValue | 8289 | 10 | — | 0120-giac-3.js |
| applyUnc | 8301 | 1 | — | 0120-giac-3.js |
| settlePM | 8306 | 1 | — | 0120-giac-3.js |
| settleUnc | 8311 | 23 | — | 0120-giac-3.js |
| pmRight | 8351 | 1 | — | 0120-giac-3.js |
| lossKind | 8352 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8367 | 1 | — | 0120-giac-3.js |
| lossFound | 8371 | 18 | — | 0120-giac-3.js |
| settleLoss | 8391 | 35 | — | 0120-giac-3.js |
| lossPreview | 8428 | 6 | — | 0120-giac-3.js |
| decParts | 8436 | 1 | — | 0120-giac-3.js |
| sigDigits | 8438 | 1 | — | 0120-giac-3.js |
| roundSig | 8440 | 1 | — | 0120-giac-3.js |
| decAgree | 8442 | 1 | — | 0120-giac-3.js |
| curPrecision | 8444 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8448 | 1 | — | 0120-giac-3.js |
| ansBack | 8464 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8482 | 1 | — | 0120-giac-3.js |
| bigGet | 8488 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8491 | 1 | — | 0120-giac-3.js |
| bigTried | 8492 | 1 | — | 0120-giac-3.js |
| hpGet | 8493 | 1 | — | 0120-giac-3.js |
| selUnc | 8497 | 5 | — | 0120-giac-3.js |
| lineUsable | 8503 | 1 | — | 0120-giac-3.js |
| refApprox | 8505 | 7 | — | 0120-giac-3.js |
| refineRefs | 8516 | 36 | — | 0120-giac-3.js |
| askExact | 8562 | 8 | — | 0120-giac-3.js |
| askValue | 8570 | 12 | — | 0120-giac-3.js |
| sameAsShown | 8584 | 23 | — | 0120-giac-3.js |
| knowSure | 8609 | 26 | — | 0120-giac-3.js |
| sureRefs | 8636 | 6 | — | 0120-giac-3.js |
| lineAgain | 8647 | 1 | — | 0120-giac-3.js |
| ungrouped | 8648 | 1 | — | 0120-giac-3.js |
| bigExact | 8649 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8690 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8702 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8708 | 4 | — | 0120-giac-3.js |
| insertResult | 8713 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8752 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8761 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8763 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8769 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8770 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8778 | 1 | — | 0120-giac-3.js |
| renderHistory | 8786 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8825 | 4 | — | 0120-giac-3.js |
| drawOlder | 8829 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8844 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8848 | 12 | — | 0120-giac-3.js |
| historyItem | 8861 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8924 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8950 | 16 | — | 0120-giac-3.js |
| oneItems | 8973 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8974 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8975 | 11 | — | 0120-giac-3.js |
| oneLines | 8986 | 14 | — | 0120-giac-3.js |
| edgeFade | 9002 | 6 | — | 0120-giac-3.js |
| fadeSel | 9012 | 1 | — | 0120-giac-3.js |
| fadesIn | 9013 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9026 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9038 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9069 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9121 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9122 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9130 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9165 | 1 | — | 0120-giac-3.js |
| historyMenu | 9166 | 93 | — | 0120-giac-3.js |
| functionOfX | 9262 | 8 | — | 0120-giac-3.js |
| outerParens | 9271 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9290 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9349 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9359 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9369 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9382 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9387 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9399 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9401 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9414 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9417 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9437 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9443 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9444 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9451 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9481 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9482 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9486 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9504 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9622 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9669 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9860 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9922 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9957 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9978 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11092 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11106 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11109 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11115 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11116 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11133 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11137 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11138 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11150 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11160 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11222 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11262 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11395 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11437 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11444 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11445 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11457 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11458 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11459 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11460 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11466 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11492 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11506 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11513 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11529 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11598 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11640 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11649 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11658 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11667 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11677 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11693 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11701 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11707 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11723 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11728 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11740 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11741 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11743 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11746 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11752 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11765 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11766 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11768 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11775 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11793 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11804 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11809 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11823 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11839 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11846 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11854 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11855 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11904 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11906 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11953 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11971 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11979 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 12000 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12001 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 12014 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12030 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12064 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12078 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12085 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12086 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12098 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12103 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12264 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12274 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12292 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12301 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12322 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12328 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12349 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12355 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12365 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12380 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12412 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12417 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12456 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12486 | 4 | — | 0150-a-line-of-the.js |
| layers | 12490 | 17 | — | 0150-a-line-of-the.js |
| panel | 12509 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12554 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12629 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12637 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12654 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12705 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12735 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12762 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12767 | 14 | — | 0160-examples.js |
| runStarter | 12781 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12791 | 1 | — | 0160-examples.js |
| useExample | 12933 | 4 | — | 0160-examples.js |
| openExamples | 12937 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12973 | 8 | — | 0170-catalogs.js |
| readCatalog | 12981 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13035 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13043 | 7 | — | 0170-catalogs.js |
| catName | 13091 | 1 | — | 0170-catalogs.js |
| openCatalog | 13253 | 68 | — | 0170-catalogs.js |
| localName | 13326 | 8 | — | 0170-catalogs.js |
| catalogRow | 13334 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13374 | 6 | — | 0170-catalogs.js |
| argSep | 13382 | 1 | — | 0170-catalogs.js |
| syntaxText | 13383 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13394 | 4 | — | 0170-catalogs.js |
| useItem | 13398 | 5 | — | 0170-catalogs.js |
| unitText | 13441 | 5 | — | 0170-catalogs.js |
| loadSugData | 13446 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13453 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13481 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13497 | 15 | — | 0170-catalogs.js |
| unitsIn | 13514 | 14 | — | 0170-catalogs.js |
| unitNote | 13528 | 1 | — | 0170-catalogs.js |
| conversionChips | 13558 | 13 | — | 0170-catalogs.js |
| nameChips | 13573 | 40 | — | 0170-catalogs.js |
| unitCategory | 13614 | 4 | — | 0170-catalogs.js |
| showSuggest | 13618 | 11 | — | 0170-catalogs.js |
| applySuggest | 13630 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13657 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13699 | 62 | — | 0170-catalogs.js |
| argContext | 13767 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13785 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13822 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13854 | 1 | — | 0180-plot.js |
| topParts | 13856 | 12 | — | 0180-plot.js |
| topEquals | 13869 | 9 | — | 0180-plot.js |
| polarText | 13879 | 1 | — | 0180-plot.js |
| lineItems | 13881 | 28 | — | 0180-plot.js |
| equal2dKey | 13913 | 1 | — | 0180-plot.js |
| equal2dFor | 13914 | 9 | — | 0180-plot.js |
| plotItems | 13923 | 7 | — | 0180-plot.js |
| itemDefines | 13933 | 1 | — | 0180-plot.js |
| boxKind | 13948 | 1 | — | 0180-plot.js |
| tRange | 13950 | 1 | — | 0180-plot.js |
| sampleCurve | 13952 | 28 | — | 0180-plot.js |
| marchCells | 13982 | 48 | — | 0180-plot.js |
| gridAxis | 14030 | 1 | — | 0180-plot.js |
| computeImplicit | 14032 | 50 | — | 0180-plot.js |
| implicitWindow | 14083 | 8 | — | 0180-plot.js |
| shownExpr | 14094 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14106 | 1 | — | 0190-sliders.js |
| fkLetters | 14109 | 4 | — | 0190-sliders.js |
| sliderLetters | 14113 | 10 | — | 0190-sliders.js |
| withSliders | 14124 | 4 | — | 0190-sliders.js |
| sliderOf | 14131 | 9 | — | 0190-sliders.js |
| sliderSet | 14140 | 5 | — | 0190-sliders.js |
| sliderValues | 14145 | 5 | — | 0190-sliders.js |
| sliderShown | 14150 | 1 | — | 0190-sliders.js |
| sliderBox | 14153 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14281 | 22 | — | 0190-sliders.js |
| sliderGif | 14305 | 39 | — | 0190-sliders.js |
| frameWithBand | 14345 | 12 | — | 0190-sliders.js |
| closedCurve | 14359 | 6 | — | 0190-sliders.js |
| selfCrossings | 14371 | 35 | — | 0190-sliders.js |
| crossesItself | 14406 | 40 | — | 0190-sliders.js |
| polarCover | 14455 | 42 | — | 0190-sliders.js |
| overlapShare | 14497 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14537 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14568 | 1 | — | 0190-sliders.js |
| curveValue | 14569 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14590 | 23 | — | 0190-sliders.js |
| computeCurves | 14613 | 12 | — | 0190-sliders.js |
| curvesBox | 14626 | 8 | — | 0190-sliders.js |
| drawCurves | 14634 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14654 | 10 | — | 0190-sliders.js |
| openPlot | 14664 | 213 | — | 0190-sliders.js |
| openPlotWith | 14885 | 30 | — | 0190-sliders.js |
| askEngine | 14920 | 4 | — | 0190-sliders.js |
| askNumber | 14929 | 4 | — | 0190-sliders.js |
| askText | 14935 | 1 | — | 0190-sliders.js |
| withoutC | 14939 | 8 | — | 0190-sliders.js |
| applyPending | 14948 | 45 | — | 0190-sliders.js |
| compute | 14993 | 98 | — | 0190-sliders.js |
| autoView | 15091 | 50 | — | 0190-sliders.js |
| ctlRoom | 15142 | 4 | — | 0190-sliders.js |
| withoutRoom | 15147 | 5 | — | 0190-sliders.js |
| gifRoom | 15153 | 5 | — | 0190-sliders.js |
| niceStep | 15158 | 6 | — | 0190-sliders.js |
| fmt | 15165 | 7 | — | 0190-sliders.js |
| gridValues | 15174 | 8 | — | 0190-sliders.js |
| viewOk | 15183 | 4 | — | 0190-sliders.js |
| draw | 15187 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15298 | 27 | — | 0190-sliders.js |
| shortValue | 15327 | 10 | — | 0190-sliders.js |
| zoom | 15337 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15368 | 134 | — | 0190-sliders.js |
| showPoint | 15502 | 22 | — | 0190-sliders.js |
| setItems | 15525 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15557 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15605 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15606 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15611 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15627 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15631 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15632 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15647 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15676 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15686 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15711 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15772 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15777 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15778 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15780 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15784 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15795 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15806 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15816 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15842 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15860 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15884 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15896 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15905 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15908 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15910 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15918 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15938 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15961 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15969 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15971 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15985 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16011 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16013 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16019 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16034 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16042 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16044 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16064 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16087 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16093 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16100 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16122 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16153 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16159 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16169 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16201 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16221 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16223 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16233 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16251 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16259 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16266 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16283 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16295 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16308 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16310 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16315 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16321 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16322 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16324 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16325 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16332 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16342 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16350 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16402 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16407 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16415 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16430 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16462 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16531 | 65 | — | 0230-area.js |
| syncAreaBox | 16597 | 8 | — | 0230-area.js |
| setAreaOpen | 16607 | 11 | — | 0230-area.js |
| revToggled | 16620 | 11 | — | 0230-area.js |
| revFailed | 16639 | 6 | — | 0230-area.js |
| revLit | 16645 | 1 | — | 0230-area.js |
| revTo3d | 16646 | 25 | — | 0230-area.js |
| revHint | 16673 | 13 | — | 0230-area.js |
| revReady | 16688 | 7 | — | 0230-area.js |
| buildShapes | 16699 | 27 | — | 0230-area.js |
| buildShapes2d | 16726 | 1 | — | 0230-area.js |
| drawShape2d | 16729 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16741 | 23 | — | 0230-area.js |
| areaG | 16764 | 1 | — | 0230-area.js |
| areaTyped | 16768 | 1 | — | 0230-area.js |
| areaPairChanged | 16769 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16841 | 16 | — | 0230-area.js |
| findCrossings | 16861 | 44 | — | 0230-area.js |
| crossingsOver | 16908 | 12 | — | 0230-area.js |
| niceNumber | 16922 | 14 | — | 0230-area.js |
| short | 16936 | 1 | — | 0230-area.js |
| splitRoots | 16938 | 8 | — | 0230-area.js |
| computeArea | 16949 | 12 | — | 0230-area.js |
| areaNotDrawn | 16962 | 10 | — | 0230-area.js |
| areaKey | 16973 | 4 | — | 0230-area.js |
| showAreaMode | 16977 | 7 | — | 0230-area.js |
| setAreaMode | 16984 | 11 | — | 0230-area.js |
| revealArea | 16996 | 9 | — | 0230-area.js |
| computeAreaOnly | 17006 | 95 | — | 0230-area.js |
| seriesY | 17103 | 11 | — | 0230-area.js |
| drawArea | 17114 | 88 | — | 0230-area.js |
| fmtK | 17203 | 5 | — | 0230-area.js |
| revState | 17209 | 4 | — | 0230-area.js |
| revUndoable | 17213 | 12 | — | 0230-area.js |
| revRestore | 17225 | 7 | — | 0230-area.js |
| revOpen | 17233 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17252 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17253 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17255 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17260 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17272 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17275 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17288 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17303 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17352 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17359 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17366 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17377 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17400 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17421 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17435 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17445 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17449 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17504 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17506 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17652 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17679 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17770 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17916 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17948 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17961 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17977 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17978 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17980 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17992 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18005 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18012 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18016 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18027 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18233 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18250 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18416 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18434 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18437 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18461 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18481 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18488 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18513 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18526 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18592 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18705 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18740 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18753 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18783 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18805 | 1 | — | 0260-volume.js |
| shapeTo3d | 18807 | 7 | — | 0260-volume.js |
| buildVolume3d | 18814 | 146 | — | 0260-volume.js |
| volumeAuto | 18962 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18974 | 7 | — | 0260-volume.js |
| drawSphere | 18983 | 26 | — | 0260-volume.js |
| clearVolume | 19010 | 8 | — | 0260-volume.js |
| setVolumeShade | 19020 | 15 | — | 0260-volume.js |
| solidNow | 19043 | 7 | — | 0260-volume.js |
| showSolidValues | 19050 | 17 | — | 0260-volume.js |
| solidRefresh | 19068 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19073 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19080 | 30 | — | 0260-volume.js |
| volumeSetup | 19111 | 10 | — | 0260-volume.js |
| realRegion | 19131 | 10 | — | 0260-volume.js |
| findRealRegion | 19141 | 58 | — | 0260-volume.js |
| signChanges | 19200 | 9 | — | 0260-volume.js |
| polar | 19209 | 1 | — | 0260-volume.js |
| regionExpr | 19212 | 6 | — | 0260-volume.js |
| regionNumeric | 19220 | 10 | — | 0260-volume.js |
| regionDigits | 19231 | 1 | — | 0260-volume.js |
| regionExact | 19237 | 1 | — | 0260-volume.js |
| regionIntegral | 19240 | 8 | — | 0260-volume.js |
| aboutValue | 19249 | 1 | — | 0260-volume.js |
| computeVolume | 19252 | 32 | — | 0260-volume.js |
| encOffer | 19287 | 9 | — | 0260-volume.js |
| computeSurface | 19298 | 71 | — | 0260-volume.js |
| encD | 19392 | 1 | — | 0260-volume.js |
| encGrid | 19394 | 5 | — | 0260-volume.js |
| encParts | 19400 | 22 | — | 0260-volume.js |
| encEdge | 19424 | 14 | — | 0260-volume.js |
| nearSimples | 19439 | 12 | — | 0260-volume.js |
| nearSimple | 19451 | 1 | — | 0260-volume.js |
| shiftSq | 19453 | 1 | — | 0260-volume.js |
| encValues | 19455 | 1 | — | 0260-volume.js |
| encRound | 19457 | 39 | — | 0260-volume.js |
| encRect | 19498 | 33 | — | 0260-volume.js |
| encSum | 19533 | 28 | — | 0260-volume.js |
| encNumeric | 19563 | 6 | — | 0260-volume.js |
| encText | 19570 | 12 | — | 0260-volume.js |
| encExpr | 19584 | 13 | — | 0260-volume.js |
| encIntegral | 19599 | 20 | — | 0260-volume.js |
| encRegion | 19622 | 34 | — | 0260-volume.js |
| computeEnclosed | 19657 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19747 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19748 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19761 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19773 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19794 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19796 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19896 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19969 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19986 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19986 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19988 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19996 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20011 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20019 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20025 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20060 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20070 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20082 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20166 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20172 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20181 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20260 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20262 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20271 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20296 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20327 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20393 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20413 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20426 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20437 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20438 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20444 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20502 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20503 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20503 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20504 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20505 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20506 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20507 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20544 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20558 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20559 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20565 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20589 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20598 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20633 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20640 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20643 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20650 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20668 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20675 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20703 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20710 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20715 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20716 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20906 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20919 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20969 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20977 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20993 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21027 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21045 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21046 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21053 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21059 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21071 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21076 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21091 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21110 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21131 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21181 | 10 | — | 0290-3d-plot-1.js |
| labText | 21192 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21195 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21196 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21207 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21222 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21227 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21246 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21261 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21290 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21292 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21294 | 1 | — | 0290-3d-plot-1.js |
| digits | 21296 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21306 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21310 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21317 | 29 | — | 0290-3d-plot-1.js |
| digText | 21347 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21356 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21358 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21360 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21364 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21376 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21456 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21465 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21481 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21488 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21661 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21688 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21717 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21738 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21750 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21763 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21776 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21834 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21837 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21866 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21944 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21975 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22016 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22061 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22068 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22074 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22083 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22088 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22094 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22095 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22096 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22100 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22101 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22102 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22110 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22162 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22186 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22243 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22273 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22306 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22330 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22337 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22396 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22403 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22614 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22633 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22676 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22679 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22680 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22682 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22686 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22692 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22807 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22856 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22876 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23011 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23024 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23081 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23202 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23367 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23410 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23611 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23632 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23634 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23645 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23664 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23695 | 1 | — | 0310-3d-plot-3.js |
| pp | 23697 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23700 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23707 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23717 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23724 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23762 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23802 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23810 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23817 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23847 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23849 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23856 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23873 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23887 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23962 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24077 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24147 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24176 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24229 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24254 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24313 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24325 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24577 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24581 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25368 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25381 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25402 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25433 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25653 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25654 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25656 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25665 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25666 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25668 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25671 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25672 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25678 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25689 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25690 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25703 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25736 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25750 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25770 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25793 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25817 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25837 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25854 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25859 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25865 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25879 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25880 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25897 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25923 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25937 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25961 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25974 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26001 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26544 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26550 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26554 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26555 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26556 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26562 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26581 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26639 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26643 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26649 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26657 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26670 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26875 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26932 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26935 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26938 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26939 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26940 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26966 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26973 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26985 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26994 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27014 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27037 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27043 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27047 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27066 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27104 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27148 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27182 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27184 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27185 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27191 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27193 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27205 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27218 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27230 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27241 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27260 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27273 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27295 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27302 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27314 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27319 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27364 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27392 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27407 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27455 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27703 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27728 | 14 | — | 0380-user-definitions.js |
| noteNames | 27743 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27762 | 8 | — | 0380-user-definitions.js |
| noArgument | 27771 | 1 | — | 0380-user-definitions.js |
| savedForm | 27773 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27778 | 30 | — | 0380-user-definitions.js |
| renameDef | 27812 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27823 | 5 | — | 0380-user-definitions.js |
| defsNow | 27829 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27835 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27851 | 1 | — | 0380-user-definitions.js |
| openDefs | 27852 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28007 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28015 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28034 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28062 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28072 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28073 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28082 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28093 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28103 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28147 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28168 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28180 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28193 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28206 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28207 | 28 | — | 0400-history-search-selection.js |
| selKey | 28240 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28241 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28265 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28290 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28298 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28327 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28335 | 12 | — | 0400-history-search-selection.js |
| selMore | 28347 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28420 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28425 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28437 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28438 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28454 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28463 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28493 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28507 | 7 | — | 0410-memory-keys.js |
| showMemory | 28514 | 10 | — | 0410-memory-keys.js |
| memOp | 28530 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28549 | 1 | — | 0410-memory-keys.js |
| memRecall | 28558 | 3 | — | 0410-memory-keys.js |
| memAdd | 28563 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28633 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28647 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28664 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28669 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28686 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28696 | 5 | — | 0420-what-is-new.js |
| CARDS | 28703 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28711 | 5 | — | 0420-what-is-new.js |
| closeNews | 28718 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28719 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28763 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28786 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28787 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28790 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28801 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28803 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28832 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28842 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28847 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28856 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28906 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28908 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28924 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28934 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28944 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28952 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28954 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28975 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28997 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29015 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29024 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29041 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29044 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29050 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29059 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29069 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29080 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29105 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29109 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29116 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29137 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29138 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29152 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29158 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29164 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29179 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29283 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29290 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29318 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29324 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29333 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29340 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29347 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29349 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29355 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29360 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29365 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29366 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29367 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29376 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29381 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29392 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29399 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29423 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29426 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29443 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29474 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29481 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29484 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29487 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29491 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29502 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29521 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29743 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29760 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29762 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29770 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29774 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29781 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29790 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29797 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29804 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 29827 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29828 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29832 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29844 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29858 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29920 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29953 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30040 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30053 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30090 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30092 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30094 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30097 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30104 | 1 | — | 0440-everyday-calculations.js |
| grown | 30107 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30109 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30188 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30190 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30229 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30236 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30238 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30239 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30241 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30241 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30243 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30245 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30248 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30252 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30252 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30254 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30255 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30256 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30258 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30260 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30273 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30277 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30278 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30282 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30341 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30351 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30361 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30459 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30533 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30582 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30659 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30703 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30713 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30773 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30780 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30782 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30802 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30803 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30804 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30806 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30809 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30810 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30856 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30871 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30875 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30881 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30887 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30934 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30950 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30952 | 5 | — | 0460-statistics-1.js |
| statNum | 30958 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30973 | 5 | — | 0460-statistics-1.js |
| statVal | 30982 | 4 | — | 0460-statistics-1.js |
| statPlain | 30994 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31005 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31017 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31029 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31042 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31049 | 4 | — | 0460-statistics-1.js |
| statMedian | 31059 | 1 | — | 0460-statistics-1.js |
| statSum | 31063 | 5 | — | 0460-statistics-1.js |
| statOne | 31069 | 17 | — | 0460-statistics-1.js |
| allSame | 31089 | 1 | — | 0460-statistics-1.js |
| statLine | 31092 | 17 | — | 0460-statistics-1.js |
| statR2 | 31111 | 10 | — | 0460-statistics-1.js |
| statModels | 31122 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31242 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31256 | 1 | — | 0460-statistics-1.js |
| notePut | 31257 | 1 | — | 0460-statistics-1.js |
| noteSum | 31258 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31259 | 21 | — | 0460-statistics-1.js |
| slipKey | 31308 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31310 | 155 | — | 0460-statistics-1.js |
| importDecode | 31480 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31498 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31519 | 7 | — | 0460-statistics-1.js |
| importParse | 31527 | 33 | — | 0460-statistics-1.js |
| importFailText | 31560 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31573 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31588 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31664 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31688 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31694 | 2 | — | 0460-statistics-1.js |
| noteWord | 31698 | 1 | — | 0460-statistics-1.js |
| noteUses | 31700 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31714 | 684 | statImport | 0460-statistics-1.js |
| statLgamma | 32403 | 9 | — | 0470-statistics-2.js |
| DISTS | 32413 | 7 | — | 0470-statistics-2.js |
| distCheck | 32422 | 7 | — | 0470-statistics-2.js |
| distPdf | 32430 | 14 | — | 0470-statistics-2.js |
| distMoments | 32465 | 7 | — | 0470-statistics-2.js |
| distRange | 32472 | 8 | — | 0470-statistics-2.js |
| distExpr | 32486 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32503 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32546 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32574 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32590 | 8 | — | 0470-statistics-2.js |
| tickNum | 32598 | 1 | — | 0470-statistics-2.js |
| binStep | 32602 | 10 | — | 0470-statistics-2.js |
| statPoly | 32613 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32634 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32636 | 1 | — | 0470-statistics-2.js |
| statsNow | 32642 | 1 | — | 0470-statistics-2.js |
| statsWith | 32649 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32661 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32684 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32698 | 747 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33449 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33455 | 5 | — | 0470-statistics-2.js |
| unitKind | 33470 | 1 | — | 0470-statistics-2.js |
| convUnits | 33473 | 1 | — | 0470-statistics-2.js |
| unitShort | 33475 | 1 | — | 0470-statistics-2.js |
| unitName | 33477 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33479 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33480 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33482 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33484 | 4 | — | 0470-statistics-2.js |
| plainText | 33494 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33496 | 6 | — | 0470-statistics-2.js |
| currencySign | 33503 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33510 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33512 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33515 | 1 | — | 0470-statistics-2.js |
| unitParts | 33517 | 12 | — | 0470-statistics-2.js |
| unitWords | 33530 | 1 | — | 0470-statistics-2.js |
| unitFind | 33532 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33554 | 33 | — | 0470-statistics-2.js |
| openConverter | 33589 | 5 | — | 0470-statistics-2.js |
| convertPane | 33601 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33608 | 255 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34069 | 1 | — | 0480-tools-1.js |
| toolMatches | 34070 | 6 | — | 0480-tools-1.js |
| toolTexts | 34081 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34094 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34103 | 4 | — | 0480-tools-1.js |
| toolMoment | 34112 | 1 | — | 0480-tools-1.js |
| toolCopy | 34113 | 1 | — | 0480-tools-1.js |
| toolKeep | 34114 | 1 | — | 0480-tools-1.js |
| toolMemo | 34116 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34117 | 1 | — | 0480-tools-1.js |
| itApi | 34118 | 8 | — | 0480-tools-1.js |
| loadCAD | 34127 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34133 | 4 | — | 0480-tools-1.js |
| cadApi | 34137 | 12 | — | 0480-tools-1.js |
| openCAD | 34149 | 4 | — | 0480-tools-1.js |
| pickCad | 34155 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34180 | 8 | — | 0480-tools-1.js |
| cadArrived | 34188 | 26 | — | 0480-tools-1.js |
| loadAR | 34215 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34218 | 4 | — | 0480-tools-1.js |
| arApi | 34224 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34231 | 3 | — | 0480-tools-1.js |
| loadTech | 34237 | 4 | — | 0480-tools-1.js |
| jsonOf | 34241 | 1 | — | 0480-tools-1.js |
| techApi | 34242 | 23 | — | 0480-tools-1.js |
| openTech | 34265 | 3 | — | 0480-tools-1.js |
| openToolLine | 34269 | 1 | — | 0480-tools-1.js |
| itKindOf | 34274 | 17 | — | 0480-tools-1.js |
| itWork | 34291 | 4 | — | 0480-tools-1.js |
| itPreview | 34296 | 8 | — | 0480-tools-1.js |
| itCommit | 34305 | 13 | — | 0480-tools-1.js |
| updateItBand | 34321 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34337 | 3 | — | 0480-tools-1.js |
| useTool | 34340 | 11 | — | 0480-tools-1.js |
| toolRow | 34351 | 5 | — | 0480-tools-1.js |
| openTools | 34356 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34422 | 2 | — | 0480-tools-1.js |
| PV | 34425 | 23 | — | 0480-tools-1.js |
| PHYS | 34450 | 146 | — | 0480-tools-1.js |
| sigDigits | 34597 | 8 | — | 0480-tools-1.js |
| sigRound | 34609 | 16 | — | 0480-tools-1.js |
| unitShow | 34626 | 1 | — | 0480-tools-1.js |
| supNum | 34627 | 1 | — | 0480-tools-1.js |
| unitDim | 34630 | 8 | — | 0480-tools-1.js |
| closedExpr | 34641 | 1 | — | 0480-tools-1.js |
| physValue | 34642 | 16 | — | 0480-tools-1.js |
| physParse | 34659 | 6 | — | 0480-tools-1.js |
| physAsk | 34678 | 1 | — | 0480-tools-1.js |
| physGate | 34680 | 21 | — | 0480-tools-1.js |
| physSolve | 34701 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34753 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34950 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34951 | 1 | — | 0480-tools-1.js |
| prRng | 34954 | 5 | — | 0480-tools-1.js |
| prGcd | 34959 | 1 | — | 0480-tools-1.js |
| prQ | 34960 | 1 | — | 0480-tools-1.js |
| prQtext | 34961 | 1 | — | 0480-tools-1.js |
| prPoly | 34964 | 9 | — | 0480-tools-1.js |
| prMake | 34974 | 75 | — | 0480-tools-1.js |
| prSteps | 35050 | 1 | — | 0480-tools-1.js |
| prAsk | 35051 | 6 | — | 0480-tools-1.js |
| prAnswer | 35058 | 8 | — | 0480-tools-1.js |
| prParts | 35067 | 7 | — | 0480-tools-1.js |
| prJudge | 35075 | 23 | — | 0480-tools-1.js |
| prHint | 35099 | 11 | — | 0480-tools-1.js |
| prRedo | 35110 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35111 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35112 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35116 | 2 | — | 0480-tools-1.js |
| prIsIT | 35118 | 1 | — | 0480-tools-1.js |
| prSub | 35119 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35120 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35121 | 76 | — | 0480-tools-1.js |
| prAskIT | 35197 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35223 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35235 | 18 | — | 0480-tools-1.js |
| prHintIT | 35254 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35282 | 32 | — | 0480-tools-1.js |
| itGoName | 35430 | 6 | — | 0490-tools-2.js |
| itGo | 35436 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35441 | 23 | — | 0490-tools-2.js |
| openITIndex | 35464 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35478 | 13 | — | 0490-tools-2.js |
| prPrint | 35491 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35501 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35611 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35695 | 1 | — | 0490-tools-2.js |
| cardOf | 35704 | 1 | — | 0490-tools-2.js |
| levelName | 35705 | 1 | — | 0490-tools-2.js |
| openLearn | 35706 | 30 | — | 0490-tools-2.js |
| cardGraph | 35737 | 37 | — | 0490-tools-2.js |
| cardExample | 35778 | 18 | — | 0490-tools-2.js |
| cardSection | 35796 | 1 | — | 0490-tools-2.js |
| symLearned | 35813 | 1 | — | 0490-tools-2.js |
| symDictInto | 35814 | 25 | — | 0490-tools-2.js |
| symExample | 35843 | 7 | — | 0490-tools-2.js |
| symSlider | 35851 | 28 | — | 0490-tools-2.js |
| openSymCard | 35880 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35907 | 33 | — | 0490-tools-2.js |
| openCard | 35941 | 34 | — | 0490-tools-2.js |
| autoArgs | 35976 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35977 | 27 | — | 0490-tools-2.js |
| keyWhere | 36008 | 8 | — | 0490-tools-2.js |
| howShown | 36016 | 1 | — | 0490-tools-2.js |
| howGo | 36017 | 1 | — | 0490-tools-2.js |
| howRow | 36018 | 9 | — | 0490-tools-2.js |
| cardForLine | 36028 | 24 | — | 0490-tools-2.js |
| cardKeys | 36053 | 1 | — | 0490-tools-2.js |
| cardHow | 36058 | 7 | — | 0490-tools-2.js |
| lsE | 36066 | 1 | — | 0490-tools-2.js |
| lsS | 36067 | 1 | — | 0490-tools-2.js |
| ownText | 36069 | 1 | — | 0490-tools-2.js |
| lessonFill | 36080 | 10 | — | 0490-tools-2.js |
| prHow | 36092 | 1 | — | 0490-tools-2.js |
| unitSheet | 36095 | 10 | — | 0490-tools-2.js |
| newestLine | 36108 | 1 | — | 0490-tools-2.js |
| openToolId | 36109 | 1 | — | 0490-tools-2.js |
| open3dTry | 36110 | 7 | — | 0490-tools-2.js |
| needLine | 36117 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36118 | 36 | — | 0490-tools-2.js |
| openAppCard | 36154 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36173 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36178 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36186 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36198 | 8 | — | 0500-lists.js |
| openLists | 36206 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36230 | 2 | — | 0510-result-actions.js |
| copyActs | 36232 | 1 | — | 0510-result-actions.js |
| valueSheet | 36233 | 6 | — | 0510-result-actions.js |
| resultSheet | 36247 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36260 | 7 | — | 0510-result-actions.js |
| keepResult | 36275 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36285 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36461 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36669 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36711 | 1 | — | 0520-settings.js |
| updateChips | 36712 | 12 | — | 0520-settings.js |
| fitBar | 36732 | 6 | — | 0520-settings.js |
| fitEntry | 36757 | 27 | — | 0520-settings.js |
| fieldInSight | 36786 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36796 | 10 | — | 0520-settings.js |
| precisionOther | 36807 | 6 | — | 0520-settings.js |
| cycle | 36813 | 7 | — | 0520-settings.js |
| quickNow | 36824 | 1 | — | 0520-settings.js |
| quickSheet | 36825 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36847 | 6 | — | 0520-settings.js |
| saveSettings | 36858 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36876 | 5 | — | 0530-about.js |
| shareApp | 36882 | 6 | — | 0530-about.js |
| sendFeedback | 36890 | 9 | — | 0530-about.js |
| openAbout | 36899 | 51 | — | 0530-about.js |
| loadLicenses | 36951 | 10 | — | 0530-about.js |
| openLicenses | 36961 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36990 | 1 | — | 0540-pro.js |
| proPrompt | 36996 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37033 | 5 | — | 0540-pro.js |
| openTerms | 37041 | 1 | — | 0540-pro.js |
| cautionLine | 37047 | 4 | — | 0540-pro.js |
| joinSentences | 37052 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37057 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37069 | 1 | — | 0540-pro.js |
| PRO_LINE | 37071 | 24 | — | 0540-pro.js |
| PRO_INFO | 37096 | 32 | — | 0540-pro.js |
| proFeatures | 37132 | 7 | — | 0540-pro.js |
| proIco | 37162 | 6 | — | 0540-pro.js |
| freeFeatures | 37169 | 6 | — | 0540-pro.js |
| openPro | 37175 | 7 | — | 0540-pro.js |
| proStrip | 37186 | 18 | — | 0540-pro.js |
| fillPro | 37204 | 78 | — | 0540-pro.js |
| buyPro | 37282 | 4 | — | 0540-pro.js |
| restorePro | 37286 | 5 | — | 0540-pro.js |
| proChanged | 37292 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37308 | 30 | — | 0550-export.js |
| plainNumber | 37343 | 4 | — | 0550-export.js |
| clearHistImport | 37355 | 4 | histImport | 0550-export.js |
| importHistory | 37359 | 6 | histImport | 0550-export.js |
| csvContext | 37380 | 6 | — | 0550-export.js |
| readContext | 37386 | 13 | — | 0550-export.js |
| mapSnapshot | 37399 | 1 | — | 0550-export.js |
| fitFormOk | 37404 | 1 | — | 0550-export.js |
| histArith | 37405 | 1 | — | 0550-export.js |
| histValueOk | 37406 | 1 | — | 0550-export.js |
| saysExact | 37409 | 1 | — | 0550-export.js |
| keptValueOk | 37410 | 1 | — | 0550-export.js |
| histDec | 37418 | 1 | — | 0550-export.js |
| histKindCell | 37426 | 1 | — | 0550-export.js |
| histValueCell | 37434 | 1 | — | 0550-export.js |
| histSolFits | 37437 | 9 | — | 0550-export.js |
| histValueFits | 37449 | 21 | — | 0550-export.js |
| histToolFromFile | 37474 | 15 | — | 0550-export.js |
| exprForm | 37493 | 1 | — | 0550-export.js |
| histKeyExpr | 37494 | 1 | — | 0550-export.js |
| histFromComma | 37496 | 7 | — | 0550-export.js |
| histFromFile | 37507 | 6 | — | 0550-export.js |
| histExprFromFile | 37516 | 4 | — | 0550-export.js |
| histMinute | 37522 | 1 | — | 0550-export.js |
| histFileSame | 37535 | 23 | — | 0550-export.js |
| histAnswerKey | 37561 | 6 | — | 0550-export.js |
| histSameLine | 37570 | 2 | — | 0550-export.js |
| renumberRead | 37576 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37591 | 6 | — | 0550-export.js |
| parseHistoryFile | 37598 | 94 | — | 0550-export.js |
| histCsvKey | 37717 | 1 | — | 0550-export.js |
| readHistoryFile | 37726 | 85 | histPinned | 0550-export.js |
| historyFileText | 37815 | 1 | — | 0550-export.js |
| exportHistory | 37818 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37842 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37847 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37855 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37865 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37871 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37880 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37898 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37928 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37951 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 37963 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 37974 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38012 | 7 | — | 0570-back-pause.js |
| resetKeys | 38023 | 5 | — | 0570-back-pause.js |
| resetSheet | 38028 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38053 | 12 | — | 0570-back-pause.js |
| undoReady | 38067 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38071 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38073 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38076 | 7 | — | 0570-back-pause.js |
| resetAll | 38083 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38113 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38122 | 23 | — | 0570-back-pause.js |
| defsOf | 38145 | 1 | — | 0570-back-pause.js |
| namesGone | 38147 | 10 | — | 0570-back-pause.js |
| putBackLater | 38160 | 7 | — | 0570-back-pause.js |
| lostSheet | 38169 | 10 | — | 0570-back-pause.js |
| resetUndo | 38179 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38240 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38249 | 4 | — | 0570-back-pause.js |
| plainObj | 38253 | 1 | — | 0570-back-pause.js |
| keptInner | 38255 | 1 | — | 0570-back-pause.js |
| nameOk | 38257 | 1 | — | 0570-back-pause.js |
| textOk | 38258 | 1 | — | 0570-back-pause.js |
| defVarOk | 38259 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38260 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38263 | 2 | — | 0570-back-pause.js |
| backupValue | 38266 | 57 | — | 0570-back-pause.js |
| backupCheck | 38326 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38375 | 4 | — | 0570-back-pause.js |
| utf8Size | 38400 | 10 | — | 0570-back-pause.js |
| megabytes | 38410 | 1 | — | 0570-back-pause.js |
| groupedInt | 38411 | 1 | — | 0570-back-pause.js |
| backupOver | 38413 | 35 | — | 0570-back-pause.js |
| backupData | 38449 | 24 | — | 0570-back-pause.js |
| backupExport | 38473 | 31 | — | 0570-back-pause.js |
| backupSaved | 38505 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38519 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38537 | 13 | — | 0570-back-pause.js |
| backupArrived | 38551 | 7 | — | 0570-back-pause.js |
| backupSheet | 38559 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38589 | 1 | — | 0570-back-pause.js |
| defineEach | 38591 | 13 | — | 0570-back-pause.js |
| backupApply | 38604 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38655 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38656 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38689 | 3 | — | 0580-boot.js |
| activeSkin | 38692 | 1 | — | 0580-boot.js |
| skinFace | 38694 | 6 | — | 0580-boot.js |
| openSettingAt | 38701 | 8 | — | 0580-boot.js |
| openThemes | 38710 | 5 | — | 0580-boot.js |
| closeSkinTip | 38720 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38721 | 21 | skinTip | 0580-boot.js |
| tellBars | 38745 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38755 | 7 | — | 0580-boot.js |
| addKeyHint | 38763 | 4 | — | 0580-boot.js |
| syncKeyHints | 38767 | 6 | — | 0580-boot.js |
| fitKeyHints | 38775 | 13 | — | 0580-boot.js |
| applyTheme | 38789 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38820 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38845 | 19 | — | 0580-boot.js |
| chooseLanguage | 38867 | 5 | — | 0580-boot.js |
| langAutoLabel | 38873 | 5 | — | 0580-boot.js |
| langAutoNote | 38878 | 1 | — | 0580-boot.js |
| setLanguage | 38879 | 25 | — | 0580-boot.js |
| boot | 38928 | 29 | — | 0580-boot.js |
| startupMark | 38962 | 8 | — | 0580-boot.js |
| startEngine | 38970 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
